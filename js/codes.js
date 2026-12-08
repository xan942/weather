// codes.js — WMO weather codes: condition text and art group

// each code Open-Meteo can return: [condition text, picture group]
export const CODES = {
  0: ["Clear", "clear"],                                          // clear sky
  1: ["Mainly clear", "partly"],                                  // a few clouds
  2: ["Partly cloudy", "partly"],                                 // some clouds
  3: ["Overcast", "cloudy"],                                      // full cloud cover
  45: ["Fog", "fog"],                                             // fog
  48: ["Depositing rime fog", "fog"],                             // freezing fog that leaves ice
  51: ["Light drizzle", "rain"],                                  // drizzle, three strengths
  53: ["Moderate drizzle", "rain"],
  55: ["Dense drizzle", "rain"],
  56: ["Light freezing drizzle", "rain"],                         // freezing drizzle, two strengths
  57: ["Dense freezing drizzle", "rain"],
  61: ["Slight rain", "rain"],                                    // rain, three strengths
  63: ["Moderate rain", "rain"],
  65: ["Heavy rain", "rain"],
  66: ["Light freezing rain", "rain"],                            // freezing rain, two strengths
  67: ["Heavy freezing rain", "rain"],
  71: ["Slight snow", "snow"],                                    // snowfall, three strengths
  73: ["Moderate snow", "snow"],
  75: ["Heavy snow", "snow"],
  77: ["Snow grains", "snow"],                                    // tiny ice grains
  80: ["Slight rain showers", "rain"],                            // rain showers, three strengths
  81: ["Moderate rain showers", "rain"],
  82: ["Violent rain showers", "rain"],
  85: ["Slight snow showers", "snow"],                            // snow showers, two strengths
  86: ["Heavy snow showers", "snow"],
  95: ["Thunderstorm", "thunderstorm"],                           // thunderstorm
  96: ["Thunderstorm with slight hail", "thunderstorm"],          // thunderstorm with hail, two strengths
  99: ["Thunderstorm with heavy hail", "thunderstorm"],
};

// the text and picture group for a code; a code not in the table shows as "Unknown" with the cloudy picture
export function describe(code) {
  const entry = CODES[code];                                      // look the code up
  return entry ? { text: entry[0], group: entry[1] } : { text: "Unknown", group: "cloudy" }; // found, or the fallback
}
