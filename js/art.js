// art.js — one 13×5 ASCII picture per group, a day (sun) and a night (moon) version of each

// String.raw keeps every backslash as typed, so the drawings need no escaping

// the top three rows shared by fog, rain, snow and thunderstorm: sun or moon behind a cloud
const SKY = {
  day: [
    String.raw`\ | / .--.   `,
    String.raw`- O .(    ). `,
    String.raw`/ |(________)`,
  ],
  night: [
    String.raw` .-   .--.   `,
    String.raw`(   .(    ). `,
    String.raw` '-(________)`,
  ],
};

// the two rows under the cloud for each of those four groups
const FALL = {
  fog: [String.raw`  - _ - _ -  `, String.raw`   _ - _ - _ `],          // mist bands
  rain: [String.raw`   / / / /   `, String.raw`  / / / /    `],          // slanted rain
  snow: [String.raw`   *  *  *   `, String.raw`     *  *  * `],          // flakes
  thunderstorm: [String.raw`  /  /_  /   `, String.raw` /    /  /   `],  // rain with a lightning bolt in the middle
};

// the three groups drawn whole: clear, partly cloudy, overcast
export const ART = {
  clear: {
    day: [                                                        // full sun with rays
      String.raw`    \ | /    `,
      String.raw`  '. .-. .'  `,
      String.raw`  - (   ) -  `,
      String.raw`  .' '-' '.  `,
      String.raw`    / | \    `,
    ],
    night: [                                                      // crescent moon and stars
      String.raw`   .--.   *  `,
      String.raw`  (  .'      `,
      String.raw` (  (    .   `,
      String.raw`  (  '.    * `,
      String.raw`   '--'      `,
    ],
  },
  partly: {
    day: [                                                        // small sun with one cloud in front
      String.raw`\ | /        `,
      String.raw`- O -.--.    `,
      String.raw`/ |.(    ).  `,
      String.raw`  (________) `,
      String.raw`             `,
    ],
    night: [                                                      // small moon with one cloud and two stars
      String.raw` .-          `,
      String.raw`(   *.--.    `,
      String.raw` '-.(    ).  `,
      String.raw`  (________) `,
      String.raw`      *      `,
    ],
  },
  cloudy: {
    day: [                                                        // two clouds almost hiding the sun
      String.raw`\ | /        `,
      String.raw`- .--.  .--. `,
      String.raw`.(    )(    )`,
      String.raw`(___________)`,
      String.raw`             `,
    ],
    night: [                                                      // two clouds almost hiding the moon
      String.raw` .-          `,
      String.raw`( .--.  .--. `,
      String.raw`.(    )(    )`,
      String.raw`(___________)`,
      String.raw`             `,
    ],
  },
};

// add the four groups with precipitation: the shared sky on top, the group's own rows below
for (const [group, rows] of Object.entries(FALL)) {
  ART[group] = { day: [...SKY.day, ...rows], night: [...SKY.night, ...rows] }; // day and night versions
}

// the picture for a group, day or night, as one block of text for the <pre>
export function picture(group, isDay) {
  const art = ART[group] ?? ART.cloudy;                           // a group with no picture falls back to cloudy
  return (isDay ? art.day : art.night).join("\n");                // rows joined with line breaks
}
