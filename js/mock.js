// mock.js — a sample /api/weather answer for the local server (not deployed)

export const MOCK = {
  place: "Northridge, California, United States",    // place name shown under the condition
  approximate: true,                                 // true when the place was guessed from the visitor's IP
  units: "us",                                       // "us" (°F, mph, ft) or "metric" (°C, km/h, m)
  timezone: "America/Los_Angeles",                   // IANA time zone of the place
  utc_offset_seconds: -28800,                        // offset from GMT in seconds (−8 hours)
  elevation: 810,                                    // already in feet or metres, matching units
  current: {
    temperature: 54,                                 // air temperature
    apparent: 54,                                    // "feels like" temperature
    code: 1,                                         // WMO weather code (1 = Mainly clear)
    is_day: 0,                                       // 1 between sunrise and sunset, 0 at night
    wind_speed: 1,                                   // wind speed
    wind_direction: 135,                             // degrees the wind comes from (135 = SE)
    uv: 0,                                           // UV index
  },
  daily: [                                           // today first, then the next six days
    { date: "2026-12-08", code: 1, min: 50, max: 61, sunrise: "2026-12-08T06:46", sunset: "2026-12-08T16:44" },
    { date: "2026-12-09", code: 3, min: 42, max: 53, sunrise: "2026-12-09T06:47", sunset: "2026-12-09T16:44" },
    { date: "2026-12-10", code: 3, min: 42, max: 63, sunrise: "2026-12-10T06:48", sunset: "2026-12-10T16:44" },
    { date: "2026-12-11", code: 61, min: 45, max: 58, sunrise: "2026-12-11T06:49", sunset: "2026-12-11T16:45" },
    { date: "2026-12-12", code: 95, min: 44, max: 55, sunrise: "2026-12-12T06:49", sunset: "2026-12-12T16:45" },
    { date: "2026-12-13", code: 2, min: 41, max: 60, sunrise: "2026-12-13T06:50", sunset: "2026-12-13T16:45" },
    { date: "2026-12-14", code: 0, min: 40, max: 66, sunrise: "2026-12-14T06:51", sunset: "2026-12-14T16:46" },
  ],
  hourly: [                                          // the next 24 hours, local time
    { time: "2026-12-08T13:00", code: 1, temperature: 60 },
    { time: "2026-12-08T14:00", code: 1, temperature: 61 },
    { time: "2026-12-08T15:00", code: 1, temperature: 61 },
    { time: "2026-12-08T16:00", code: 1, temperature: 59 },
    { time: "2026-12-08T17:00", code: 0, temperature: 56 },
    { time: "2026-12-08T18:00", code: 0, temperature: 54 },
    { time: "2026-12-08T19:00", code: 0, temperature: 53 },
    { time: "2026-12-08T20:00", code: 0, temperature: 52 },
    { time: "2026-12-08T21:00", code: 0, temperature: 51 },
    { time: "2026-12-08T22:00", code: 0, temperature: 51 },
    { time: "2026-12-08T23:00", code: 0, temperature: 50 },
    { time: "2026-12-09T00:00", code: 0, temperature: 50 },
    { time: "2026-12-09T01:00", code: 0, temperature: 49 },
    { time: "2026-12-09T02:00", code: 0, temperature: 48 },
    { time: "2026-12-09T03:00", code: 1, temperature: 48 },
    { time: "2026-12-09T04:00", code: 1, temperature: 47 },
    { time: "2026-12-09T05:00", code: 1, temperature: 48 },
    { time: "2026-12-09T06:00", code: 1, temperature: 51 },
    { time: "2026-12-09T07:00", code: 2, temperature: 54 },
    { time: "2026-12-09T08:00", code: 2, temperature: 57 },
    { time: "2026-12-09T09:00", code: 2, temperature: 59 },
    { time: "2026-12-09T10:00", code: 2, temperature: 61 },
    { time: "2026-12-09T11:00", code: 3, temperature: 62 },
    { time: "2026-12-09T12:00", code: 3, temperature: 62 },
  ],
};
