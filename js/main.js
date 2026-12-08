// main.js — fetches the weather, draws the page and wires the three controls
import { describe } from "./codes.js";                            // WMO code → condition text and picture group
import { picture } from "./art.js";                              // picture group → ASCII art

// on the local test server the page uses sample data and accepts ?code= and ?day= to preview the art
const LOCAL = ["127.0.0.1", "localhost"].includes(location.hostname);

// unit labels for each unit system the API can answer in
const UNITS = {
  us: { temp: "°F", speed: "mph", height: "ft" },                // United States and its territories
  metric: { temp: "°C", speed: "km/h", height: "m" },            // everywhere else
};

// the 16 compass points, clockwise from north, 22.5° apart
const COMPASS = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];

const $ = (id) => document.getElementById(id);                   // shorthand: find an element by its id

let data = null;                                                 // the last answer, kept so Daily/Hourly redraws without fetching
let view = "daily";                                              // which forecast list is showing: "daily" or "hourly"
let place = "";                                                  // the place last searched for; empty means the IP-based guess
let busy = false;                                                // true while a request runs, so a second one isn't started

// get the weather for the current place (or the IP guess) and draw it
async function load() {
  if (busy) return;                                              // ignore Refresh and Enter while a request runs
  busy = true;                                                   // mark a request as running
  $("refresh").disabled = true;                                  // grey out Refresh
  $("status").textContent = "";                                  // clear any old error
  try {
    data = LOCAL ? await sample() : await fetchWeather();        // sample data locally, the API live
    render();                                                    // draw everything from the answer
  } catch (err) {
    $("status").textContent = err.message;                       // show the one-line error; the old weather stays up
  } finally {
    busy = false;                                                // the request is over, success or not
    $("refresh").disabled = false;                               // Refresh works again
  }
}

// ask the site's API; any failure becomes one short message
async function fetchWeather() {
  const url = place ? `/api/weather?place=${encodeURIComponent(place)}` : "/api/weather"; // with the typed place, or none for the IP guess
  let res;                                                       // the API's response
  try {
    res = await fetch(url);                                      // same-origin request, allowed by the site's CSP
  } catch {
    throw new Error("Weather service unavailable");              // network failure, no answer at all
  }
  if (res.status === 400) throw new Error("Use letters, spaces and , . - ' only"); // the API refused the place's characters
  if (res.status === 404) throw new Error(place ? "Place not found" : "Location unknown, type a place"); // no match, or no IP guess to start from
  if (!res.ok) throw new Error("Weather service unavailable");   // any other error from the API
  return res.json();                                             // the weather answer
}

// the sample answer, changed by the typed place and the ?code= / ?day= preview
async function sample() {
  const { MOCK } = await import("./mock.js");                    // loaded only on the local server; never deployed
  const copy = structuredClone(MOCK);                            // change a copy so the original stays as written
  if (place) {
    copy.place = `${place} (sample data)`;                       // show the typed place so the field can be tested
    copy.approximate = false;                                    // a typed place is not an IP guess
  }
  const query = new URLSearchParams(location.search);            // the ?… part of the page address
  if (query.has("code")) copy.current.code = Number(query.get("code")); // preview any weather code
  if (query.has("day")) copy.current.is_day = Number(query.get("day")); // 1 = sun picture, 0 = moon picture
  return copy;                                                   // the answer to draw
}

// draw the current conditions, the details list and the forecast list
function render() {
  const u = units();                                             // labels for this answer's units
  const now = data.current;                                      // current conditions
  const today = data.daily[0];                                   // today's row of the daily forecast
  const cond = describe(now.code);                               // condition text and picture group
  $("art").textContent = picture(cond.group, now.is_day === 1);  // sun picture by day, moon picture by night
  $("temp").textContent = temp(now.temperature, u);              // e.g. 54°F
  $("range").textContent = `${Math.round(today.min)} / ${temp(today.max, u)}`; // e.g. 50 / 61°F
  $("condition").textContent = cond.text;                        // e.g. Mainly clear
  $("where").textContent = data.approximate ? `${data.place} (approximate, from your IP)` : data.place; // say when it's a guess
  $("feels").textContent = temp(now.apparent, u);                // feels-like temperature
  $("minmax").textContent = `${temp(today.min, u)} / ${temp(today.max, u)}`; // e.g. 50°F / 61°F
  $("wind").textContent = `${Math.round(now.wind_speed)} ${u.speed} ${compass(now.wind_direction)}`; // e.g. 1 mph SE
  $("sun").textContent = `${clock(today.sunrise)} / ${clock(today.sunset)}`; // e.g. 06:46 / 16:44
  $("elevation").textContent = `${Math.round(data.elevation).toLocaleString("en-US")} ${u.height}`; // e.g. 810 ft, with thousands commas
  $("uv").textContent = now.uv.toFixed(1);                       // one decimal, e.g. 0.0
  $("tz").textContent = zone(data.timezone, data.utc_offset_seconds); // e.g. GMT-8 (Los_Angeles)
  renderList();                                                  // the Daily or Hourly list
}

// draw the forecast list for the active view
function renderList() {
  const u = units();                                             // labels for this answer's units
  const rows = view === "daily"
    ? data.daily.map((d) => [weekday(d.date), `${temp(d.min, u)} / ${temp(d.max, u)}`, d.code]) // day name, low / high, code
    : data.hourly.map((h) => [clock(h.time), temp(h.temperature, u), h.code]);                   // HH:MM, temperature, code
  $("list").classList.toggle("hourly", view === "hourly");      // tag the list in Hourly view so its rows go on one line
  $("list").replaceChildren(...rows.map(([label, temps, code]) => { // swap the old rows for the new ones
    const li = document.createElement("li");                     // one row
    li.append(span(label), span(temps), span(describe(code).text, "cond")); // label and temperature, condition below
    return li;
  }));
}

// a <span> holding plain text; textContent never treats it as HTML
function span(text, cls) {
  const s = document.createElement("span");                      // new element
  s.textContent = text;                                          // the text, shown as-is
  if (cls) s.className = cls;                                    // optional class for styling
  return s;
}

// the unit labels for the current answer; unknown values fall back to US units
function units() {
  return UNITS[data.units] ?? UNITS.us;
}

// a temperature rounded to a whole number with its unit, e.g. 54°F
function temp(value, u) {
  return `${Math.round(value)}${u.temp}`;
}

// compass point for a wind direction in degrees, e.g. 135 → SE
function compass(deg) {
  return COMPASS[Math.round(deg / 22.5) % 16];                   // nearest of the 16 points; 360° wraps to N
}

// the HH:MM part of a local time like 2026-12-08T06:46
function clock(iso) {
  return iso.slice(11, 16);                                      // characters 12–16 are the hour and minute
}

// the day name for a date like 2026-12-08
function weekday(date) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" }); // noon UTC, so no time zone shifts the day
}

// the timezone line, e.g. GMT-8 (Los_Angeles) or GMT+5:30 (Kolkata)
function zone(name, offset) {
  const sign = offset < 0 ? "-" : "+";                           // west of Greenwich is minus
  const minutes = Math.abs(offset) / 60;                         // whole offset in minutes
  const h = Math.floor(minutes / 60);                            // whole hours
  const m = minutes % 60;                                        // leftover minutes (India, Nepal, parts of Australia)
  const city = name.split("/").pop();                            // last part of the IANA name, e.g. Los_Angeles
  return `GMT${sign}${h}${m ? `:${String(m).padStart(2, "0")}` : ""} (${city})`; // minutes only when not zero
}

// Location: Enter in the field searches for the typed place (an empty field goes back to the IP guess)
$("search").addEventListener("submit", (event) => {
  event.preventDefault();                                        // stop the browser reloading the page
  place = $("place").value.trim();                               // the typed place, without stray spaces
  load();                                                        // fetch and draw
});

// Refresh: fetch the same place again
$("refresh").addEventListener("click", load);

// Daily / Hourly: switch the list without fetching
for (const id of ["daily", "hourly"]) {
  $(id).addEventListener("click", () => {
    view = id;                                                   // remember the chosen view
    $("daily").setAttribute("aria-pressed", String(id === "daily"));   // highlight the active button
    $("hourly").setAttribute("aria-pressed", String(id === "hourly"));
    if (data) renderList();                                      // redraw the list if there's weather to show
  });
}

load();                                                          // first load: the IP guess (sample data locally)
