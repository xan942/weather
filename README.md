# Weather

A barebones weather page, live at **https://footprintz.fyi/weather/** as part of [footprintz](https://github.com/xan942/footprintz).

- Three controls: **Location** (type a place and press Enter), **Refresh**, and **Daily / Hourly**
- Current conditions with a static ASCII picture for the weather, with a sun by day and a moon by night (14 drawings)
- Details: feels like, min / max, wind, sunrise / sunset, elevation, UV index, time zone
- 7-day and 24-hour forecasts
- Starts from an approximate location based on your IP address; US places in °F, mph and feet, everywhere else in °C, km/h and metres

Plain HTML, CSS and JavaScript: no framework, no build step, nothing stored.

## Files

| File | What it does |
|---|---|
| `index.html` | Page structure |
| `css/style.css` | Layout and colours |
| `js/main.js` | Fetches the weather, draws the page, wires the controls |
| `js/codes.js` | WMO weather codes → condition text and picture |
| `js/art.js` | The ASCII pictures |
| `js/mock.js` | Sample data for local testing (not deployed) |

The data comes from `GET /api/weather` on footprintz.fyi ([api/weather.go](https://github.com/xan942/footprintz/blob/main/api/weather.go)), which looks the place up and fetches the forecast from Open-Meteo, so the browser only talks to footprintz.fyi.

## Running it locally

```bash
# serve the page on http://127.0.0.1:8002 (it uses the sample data in js/mock.js)
python3 -m http.server 8002 --bind 127.0.0.1
```

Add `?code=95&day=1` to the address to preview the picture for any weather code, by day (`day=1`) or night (`day=0`).

Weather data by [Open-Meteo.com](https://open-meteo.com/) (CC BY 4.0).
