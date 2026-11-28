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
  title: "Our Adventures",
  subtitle: "",
};

// helpers: media(folder) → { ph(name, caption), vid(name, caption) }
const media = (dir) => ({
  ph: (name, caption = "") => ({ src: `photos/${dir}/${name}.jpg`, thumb: `photos/${dir}/thumb-${name}.jpg`, caption }),
  vid: (name, caption = "") => ({ src: `photos/${dir}/${name}.mp4`, thumb: `photos/${dir}/thumb-${name}.jpg`, caption, video: true }),
});
const W = media("west-tx-nm");
const E = media("eagle-rock-loop");
const { ph, vid } = E;

const TRIPS = [
  {
    id: "lady-bird-lake-2026",
    name: "Lady Bird Lake Night Paddle",
    type: "boat",
    color: "#8a4fbf",
    description: "Out on the water under the Austin skyline.",
    labelDir: "left",
    stops: [
      { name: "Lady Bird Lake, Austin, TX", lat: 30.2621, lng: -97.7479, date: "2026-09-01",
        photos: [ media("lady-bird-lake").ph("selfie"), media("lady-bird-lake").ph("skyline-1", "Downtown from the water"),
                  media("lady-bird-lake").ph("skyline-2"), media("lady-bird-lake").ph("skyline-pano", "Skyline panorama") ] },
    ],
  },
  {
    id: "west-tx-nm-2026",
    name: "West Texas & New Mexico",
    type: "road",
    color: "#2b7bb9",
    description: "Spring-fed swimming, caves, desert camping, a mountaintop fire lookout, and lava flows.",
    stops: [
      { name: "Austin, TX", lat: 30.2672, lng: -97.7431, date: "2026-10-23", note: "Start", photos: [] },
      { name: "Balmorhea State Park, TX", lat: 30.9436, lng: -103.7822, date: "2026-10-24",
        photos: [ W.ph("balmorhea-1", "Swim in the springs"), W.ph("balmorhea-2"), W.ph("truck-rest-stop"), W.ph("ladybug", "Spotted hitchhiker") ] },
      { name: "Guadalupe foothills, NM", lat: 32.2637, lng: -104.6717, date: "2026-10-24", note: "Caving & camp",
        photos: [ W.ph("drive-1", "Desert miles"), W.ph("drive-2"), W.ph("cave-1", "Cave day"), W.ph("cave-2"),
                  W.ph("camp-1", "Camp at dusk"), W.ph("camp-2") ] },
      { name: "Near Carlsbad, NM", lat: 32.2920, lng: -104.3413, date: "2026-10-25",
        photos: [ W.vid("box-turtle", "Ornate box turtle crossing") ] },
      { name: "Cloudcroft, NM", lat: 32.9587, lng: -105.7432, date: "2026-10-25",
        photos: [ W.ph("chess", "Chess break") ] },
      { name: "Monjeau Lookout, NM", lat: 33.4308, lng: -105.7315, date: "2026-10-25", dateEnd: "2026-10-26",
        note: "Night at the fire lookout", labelDir: "top",
        photos: [ W.ph("lookout-night", "Lookout under the stars"), W.ph("lookout-moon", "Moonrise"),
                  W.ph("lookout-pano", "Sunrise over the Sacramento Mountains"), W.ph("lookout-morning"), W.ph("lookout-truck") ] },
      { name: "Ruidoso, NM", lat: 33.3664, lng: -105.6653, date: "2026-10-26", labelDir: "bottom",
        photos: [ W.ph("ruidoso-cafe", "Morning coffee") ] },
      { name: "Valley of Fires, NM", lat: 33.6839, lng: -105.9195, date: "2026-10-26",
        photos: [ W.ph("lava-1", "Lava flow"), W.ph("lava-2", "Pahoehoe ropes") ] },
      { name: "Los Alamos, NM", lat: 35.8800, lng: -106.3031, date: "2026-10-27", photos: [] },
    ],
  },
  {
    id: "eagle-rock-loop-2026",
    name: "Evil Cock Loop & Beaver's Bend",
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
      { name: "Evil Cock Loop: Winding Stairs trailhead", lat: 34.3661, lng: -93.9022,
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
