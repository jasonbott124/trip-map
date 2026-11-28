// ============================================================
//  TRIP DATA — this is the only file you need to edit.
// ============================================================
//  - type:  "road" (solid line), "flight" (dashed arc), "hike" (dotted), "train", "boat"
//  - color: any CSS color for the route line
//  - stops: in order. lat/lng from Google Maps (right-click a spot → copy coords)
//  - date:  "YYYY-MM-DD"  (shown as a label on the map)
//  - photos: paths inside /photos, e.g. "photos/big-bend/sunrise.jpg"
//            caption is optional
//  - segmentType (optional, on a stop): overrides how you got TO this stop,
//            e.g. a road trip where one leg was a flight
// ============================================================

const SITE = {
  title: "Our Trips",
  subtitle: "Every road trip & adventure, mapped",
};

const TRIPS = [
  {
    id: "sample-trip-1",
    name: "Sample Road Trip (placeholder)",
    type: "road",
    color: "#e4572e",
    description: "Placeholder — replace with a real trip.",
    stops: [
      { name: "Austin, TX", lat: 30.2849, lng: -97.7341, date: "2026-03-14",
        note: "Start", photos: [] },
      { name: "Marfa, TX", lat: 30.3094, lng: -104.0206, date: "2026-03-15",
        photos: [] },
      { name: "Big Bend NP", lat: 29.25, lng: -103.25, date: "2026-03-16",
        photos: [
          // { src: "photos/sample-trip-1/big-bend.jpg", caption: "Sunrise at the window" }
        ] },
      { name: "Austin, TX", lat: 30.2849, lng: -97.7341, date: "2026-03-19",
        note: "Home", photos: [] },
    ],
  },
  {
    id: "sample-trip-2",
    name: "Sample Flight Trip (placeholder)",
    type: "flight",
    color: "#2e86ab",
    description: "Placeholder — replace with a real trip.",
    stops: [
      { name: "Austin, TX", lat: 30.1975, lng: -97.6664, date: "2026-07-01", photos: [] },
      { name: "Denver, CO", lat: 39.7392, lng: -104.9903, date: "2026-07-01", photos: [] },
      { name: "Rocky Mountain NP", lat: 40.3428, lng: -105.6836, date: "2026-07-03",
        segmentType: "road", photos: [] },
    ],
  },
];
