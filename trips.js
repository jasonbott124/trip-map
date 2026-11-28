// ============================================================
//  TRIP DATA — this is the only file you need to edit.
// ============================================================
//  Trip  type: "road" | "flight" | "hike" | "train" | "boat"
//  Stop  fields:
//    name, lat, lng         — location (Google Maps → right-click → copy coords)
//    date / dateEnd         — "YYYY-MM-DD"; dateEnd for multi-day stops
//    segmentType (optional) — how you got TO this stop, if different from trip type
//    note (optional)        — short text under the name
//    photos: [{ src, thumb?, caption?, video? }]
//      video: true → src is an .mp4, thumb is its poster image
// ============================================================

const SITE = {
  title: "Our Trips",
  subtitle: "Every road trip & adventure, mapped",
};

const P = "photos/eagle-rock-loop/";
const ph = (name, caption) => ({ src: `${P}${name}.jpg`, thumb: `${P}thumb-${name}.jpg`, caption });
const vid = (name, caption) => ({ src: `${P}${name}.mp4`, thumb: `${P}thumb-${name}.jpg`, caption, video: true });

const TRIPS = [
  {
    id: "eagle-rock-loop-2026",
    name: "Eagle Rock Loop",
    type: "road",
    color: "#d9622b",
    description: "Backpacking Arkansas's longest loop trail in the Ouachita National Forest, with peak fall color.",
    stops: [
      { name: "Austin, TX", lat: 30.2672, lng: -97.7431, note: "Start", photos: [] },
      { name: "Mountain Fork River, Beavers Bend, OK", lat: 34.1403, lng: -94.7065, date: "2026-11-21",
        photos: [
          ph("mountain-fork-river", "Morning on the Mountain Fork"),
          vid("mountain-fork-hillside", "Fall color on the bluff"),
        ] },
      { name: "Eagle Rock Loop: Winding Stairs trailhead", lat: 34.3661, lng: -93.9022,
        date: "2026-11-21", dateEnd: "2026-11-23", note: "On trail",
        photos: [
          ph("trailhead-1", "Packed up and ready"),
          ph("trailhead-2", "Trailhead"),
          ph("trail-selfie-rock", ""),
          ph("fall-forest-1", ""),
          ph("fall-forest-2", ""),
          ph("rain-jacket", ""),
          vid("creek", "Creek along the trail"),
          ph("frog", "Night frog"),
          ph("headlamps-1", "Headlamp hours"),
          ph("headlamps-2", ""),
        ] },
      { name: "Little Missouri Falls area", lat: 34.4249, lng: -93.9238, date: "2026-11-23",
        segmentType: "hike", labelDir: "top",
        photos: [
          ph("trail-poles", ""),
          ph("trail-gesture", ""),
        ] },
      { name: "Arlington, TX", lat: 32.7357, lng: -97.1081, date: "2026-11-24",
        photos: [ ph("cat", "Cat break") ] },
    ],
  },
];
