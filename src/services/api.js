// Static fallback database of 12 detailed US National Parks
export const FALLBACK_PARKS = [
  {
    id: "yell",
    fullName: "Yellowstone National Park",
    states: "WY,MT,ID",
    description: "Yellowstone National Park is a nearly 3,500-sq.-mile wilderness recreation area atop a volcanic hot spot. Mostly in Wyoming, the park spreads into Montana and Idaho too. Yellowstone features dramatic canyons, alpine rivers, lush forests, hot springs and gushing geysers, including its most famous, Old Faithful. It's also home to hundreds of animal species, including bears, wolves, bison, elk and antelope.",
    latitude: 44.4280,
    longitude: -110.5885,
    images: [
      {
        url: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?q=80&w=1200",
        altText: "Grand Prismatic Spring, Yellowstone National Park",
        caption: "The colorful Grand Prismatic Spring is the largest hot spring in the United States."
      },
      {
        url: "https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?q=80&w=1200",
        altText: "Bison herd in Yellowstone",
        caption: "Bison roaming freely through the valleys of Yellowstone National Park."
      }
    ],
    activities: ["Hiking", "Camping", "Wildlife Watching", "Photography", "Geothermal Tours", "Fishing"],
    operatingHours: "Open 24 hours a day, 365 days a year. However, road closures and winter restrictions apply. Most facilities are open from late May through September.",
    entranceFees: "$35 per private vehicle, valid for 7 days. $30 per motorcycle. $20 per individual (foot/bicycle).",
    directionsInfo: "Yellowstone has five entrance stations: North Entrance (Gardiner, MT), West Entrance (West Yellowstone, MT), South Entrance (via Grand Teton NP), East Entrance (Cody, WY), and Northeast Entrance (Silver Gate, MT).",
    designation: "National Park",
    contacts: "Phone: (307) 344-7381 | Email: yell_info@nps.gov",
    weatherInfo: "Yellowstone's climate is characterized by cold winters and mild summers. Summer daytime temperatures are usually around 70-80°F, while winter temperatures can drop below zero.",
    isPopular: true,
    featured: true,
    status: "Open"
  },
  {
    id: "yose",
    fullName: "Yosemite National Park",
    states: "CA",
    description: "Yosemite National Park is in California’s Sierra Nevada mountains. It’s famed for its giant, ancient sequoia trees, and for Tunnel View, the iconic outlook of towering Bridalveil Fall and the granite cliffs of El Capitan and Half Dome. Yosemite Village offers shops, restaurants, lodging, the Yosemite Museum and the Ansel Adams Gallery, with prints of the photographer’s renowned black-and-white landscapes.",
    latitude: 37.8651,
    longitude: -119.5383,
    images: [
      {
        url: "https://images.unsplash.com/photo-1426604966848-d7adac402bff?q=80&w=1200",
        altText: "Yosemite Valley view with Half Dome and Bridalveil Fall",
        caption: "The majestic Yosemite Valley showcasing El Capitan and Half Dome."
      },
      {
        url: "https://images.unsplash.com/photo-1500964757637-c85e8a162699?q=80&w=1200",
        altText: "El Capitan at sunset",
        caption: "El Capitan towering over the Merced River under a golden sky."
      }
    ],
    activities: ["Climbing", "Hiking", "Camping", "Biking", "Waterfalls", "Photography"],
    operatingHours: "Yosemite National Park is open 24 hours per day, 365 days per year. Some roads close in winter, such as Tioga Road and Glacier Point Road.",
    entranceFees: "$35 per vehicle. $30 per motorcycle. $20 per individual (pedestrian/bicycle). All passes valid for 7 days.",
    directionsInfo: "Accessible via Highways 120, 140, and 41. Amtrak buses connect to the park, and YARTS provides regional transit service directly into the valley.",
    designation: "National Park",
    contacts: "Phone: (209) 372-0200 | Email: yose_info@nps.gov",
    weatherInfo: "Summers are warm with little rain. Spring and fall have highly variable weather. Winters are snowy and cold, especially at high elevations.",
    isPopular: true,
    featured: false,
    status: "Open"
  },
  {
    id: "grca",
    fullName: "Grand Canyon National Park",
    states: "AZ",
    description: "Grand Canyon National Park, in Arizona, encompasses much of the immense Grand Canyon, with its bands of red rock revealing millions of years of geological history. Much of the park is wilderness, but viewpoints include Mather Point, Yavapai Observation Station and Mary Colter’s Desert View Watchtower. Lipan Point, with wide views of the canyon and Colorado River, is popular, especially at sunrise and sunset.",
    latitude: 36.0544,
    longitude: -112.1401,
    images: [
      {
        url: "https://images.unsplash.com/photo-1615551043360-33de8b5f410c?q=80&w=1200",
        altText: "Sunset over the Grand Canyon",
        caption: "Layered red rock formations and canyons stretching to the horizon."
      },
      {
        url: "https://images.unsplash.com/photo-1527333656061-ca7adf608ae1?q=80&w=1200",
        altText: "Grand Canyon South Rim View",
        caption: "Wide panorama from Mather Point on the South Rim."
      }
    ],
    activities: ["Hiking", "Scenic Drives", "Ranger Programs", "Backpacking", "Helicopter Tours", "Rafting"],
    operatingHours: "South Rim is open 24 hours a day, 365 days a year. The North Rim is closed for winter (usually mid-October to mid-May).",
    entranceFees: "$35 per vehicle. $30 per motorcycle. $20 per individual. Valid for 7 days for both rims.",
    directionsInfo: "South Rim is located 60 miles north of Williams, AZ, and 80 miles northwest of Flagstaff, AZ. The North Rim is located 30 miles south of Jacob Lake, AZ.",
    designation: "National Park",
    contacts: "Phone: (928) 638-7888 | Email: grca_info@nps.gov",
    weatherInfo: "The South Rim (7,000 ft elevation) is temperate with cold winters. The inner canyon gets extremely hot in summer, regularly exceeding 100°F.",
    isPopular: true,
    featured: false,
    status: "Open"
  },
  {
    id: "zion",
    fullName: "Zion National Park",
    states: "UT",
    description: "Zion National Park is a southwest Utah nature preserve distinguished by Zion Canyon’s steep red cliffs. Forest trails along the Virgin River lead to the Emerald Pools, which have waterfalls and a hanging garden. Also popular is the Narrows, a hike through a gorge with walls up to 1,000 feet tall. The Angels Landing trail offers panoramic canyon views, ascending via a narrow, cliff-edge path.",
    latitude: 37.2982,
    longitude: -113.0263,
    images: [
      {
        url: "https://images.unsplash.com/photo-1606859309981-270838d57ed8?q=80&w=1200",
        altText: "Angels Landing, Zion National Park",
        caption: "The dramatic ridge trail of Angels Landing offering dizzying canyon views."
      },
      {
        url: "https://images.unsplash.com/photo-1533090368676-1fd25485db88?q=80&w=1200",
        altText: "The Narrows in Zion",
        caption: "Hikers wading through the Virgin River in the towering slot canyon of the Narrows."
      }
    ],
    activities: ["Hiking", "Canyoneering", "Camping", "Photography", "Shuttle Tours", "Climbing"],
    operatingHours: "Zion National Park is open all year. Shuttle systems operate from March through November.",
    entranceFees: "$35 per vehicle, $30 per motorcycle, $20 per pedestrian. Valid for 7 days. Angels Landing requires a permit program.",
    directionsInfo: "Located near Springdale, UT. Fly into Las Vegas (3 hours away) or Salt Lake City (4.5 hours away) and drive.",
    designation: "National Park",
    contacts: "Phone: (435) 772-3256 | Email: zion_park_information@nps.gov",
    weatherInfo: "Summer temperatures are hot (above 100°F). Spring and fall are pleasant. Winters are cold, with occasional snow and ice.",
    isPopular: true,
    featured: false,
    status: "Open"
  },
  {
    id: "acad",
    fullName: "Acadia National Park",
    states: "ME",
    description: "Acadia National Park is a 47,000-acre Atlantic coast recreation area primarily on Maine's Mount Desert Island. Its landscape is marked by woodland, rocky beaches and glacier-scoured granite peaks such as Cadillac Mountain, the highest point on the United States’ East Coast. Among the wildlife are moose, bear, whales and seabirds. The park includes the town of Bar Harbor, with its popular restaurants and shops.",
    latitude: 44.3386,
    longitude: -68.2733,
    images: [
      {
        url: "https://images.unsplash.com/photo-1507041957456-9c397ce39c97?q=80&w=1200",
        altText: "Rocky coast of Acadia National Park",
        caption: "Rocky Atlantic coastline and pine trees at Acadia's Ocean Path."
      },
      {
        url: "https://images.unsplash.com/photo-1498429089284-41f8cf3ffd39?q=80&w=1200",
        altText: "Cadillac Mountain Sunrise",
        caption: "CADILLAC Mountain sunrise, the first place to see the sunrise in the US during fall/winter."
      }
    ],
    activities: ["Hiking", "Biking", "Coastal Drives", "Camping", "Kayaking", "Bird Watching"],
    operatingHours: "Open year-round. However, the Park Loop Road and visitor centers are closed from December through mid-April.",
    entranceFees: "$35 per private vehicle, valid for 7 days. Cadillac Mountain summit road requires reservation during peak season.",
    directionsInfo: "Located on the coast of Maine near Bar Harbor. Easily reached via Route 3 from Ellsworth, ME.",
    designation: "National Park",
    contacts: "Phone: (207) 288-3338 | Email: acadia_information@nps.gov",
    weatherInfo: "Maritime climate. Summers are comfortable (70s°F). Winters are snowy and cold. Fall foliage peaks in October.",
    isPopular: true,
    featured: false,
    status: "Open"
  },
  {
    id: "glac",
    fullName: "Glacier National Park",
    states: "MT",
    description: "Glacier National Park is a 1,583-sq.-mile wilderness area in Montana's Rocky Mountains, with glacier-carved peaks and valleys running to the Canadian border. It's traversed by the iconic Going-to-the-Sun Road. Among more than 700 miles of multi-use trails, it has hikes to Hidden Lake and Avalanche Lake. It's also a haven for diverse wildlife, from mountain goats to grizzly bears.",
    latitude: 48.7596,
    longitude: -113.7870,
    images: [
      {
        url: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1200",
        altText: "St. Mary Lake in Glacier National Park",
        caption: "Wild Goose Island on St. Mary Lake surrounded by towering, glacier-carved peaks."
      },
      {
        url: "https://images.unsplash.com/photo-1483168527879-c66136b56105?q=80&w=1200",
        altText: "Going-to-the-Sun Road",
        caption: "The epic Going-to-the-Sun Road winding through the high mountain passes."
      }
    ],
    activities: ["Hiking", "Scenic Drives", "Camping", "Boat Tours", "Wildlife Watching", "Backpacking"],
    operatingHours: "Open 24 hours, 365 days a year. Going-to-the-Sun Road is fully open only from late June/early July until mid-October.",
    entranceFees: "$35 per vehicle (Summer), $25 per vehicle (Winter). Vehicle reservations are required for popular corridors in summer.",
    directionsInfo: "Accessible via US Highway 2. Amtrak's Empire Builder train stops at East Glacier Park and West Glacier stations.",
    designation: "National Park",
    contacts: "Phone: (406) 888-7800 | Email: glac_info@nps.gov",
    weatherInfo: "Alpine climate. Weather can change rapidly. Snow can occur even in summer. High elevations are cold and windy.",
    isPopular: false,
    featured: false,
    status: "Open"
  },
  {
    id: "grsm",
    fullName: "Great Smoky Mountains National Park",
    states: "TN,NC",
    description: "Great Smoky Mountains National Park straddles the border between North Carolina and Tennessee. The ridge-upon-ridge forest straddles the border, renowned for its diversity of plant and animal life, the beauty of its ancient mountains, and the quality of its remnants of Southern Appalachian mountain culture. It is the most visited National Park in the United States.",
    latitude: 35.6131,
    longitude: -83.4895,
    images: [
      {
        url: "https://images.unsplash.com/photo-1508873699372-7aeab60b44ab?q=80&w=1200",
        altText: "Misty mountains in Great Smoky Mountains",
        caption: "The characteristic blue mist rising from the valleys of the Smoky Mountains."
      },
      {
        url: "https://images.unsplash.com/photo-1541675154750-0444c7d51e8e?q=80&w=1200",
        altText: "Historic cabin in Cades Cove",
        caption: "An old pioneer cabin preserved in the beautiful meadow loop of Cades Cove."
      }
    ],
    activities: ["Scenic Drives", "Hiking", "Historic Cabins", "Camping", "Wildlife Watching", "Waterfalls"],
    operatingHours: "Open 24 hours a day, 365 days a year. Some secondary roads, campgrounds, and visitor centers close seasonally.",
    entranceFees: "Entrance is free. However, a parking tag is required for all vehicles parking in the park ($5 daily, $15 weekly).",
    directionsInfo: "Main entry points are Gatlinburg, TN; Townsend, TN; and Cherokee, NC. Accessible from Interstate 40.",
    designation: "National Park",
    contacts: "Phone: (865) 436-1200 | Email: grsm_info@nps.gov",
    weatherInfo: "Temperate climate. Cool summers and mild winters in valleys. High elevations can experience significant snowfall and cold.",
    isPopular: true,
    featured: false,
    status: "Open"
  },
  {
    id: "romo",
    fullName: "Rocky Mountain National Park",
    states: "CO",
    description: "Rocky Mountain National Park in northern Colorado spans the Continental Divide and encompasses protected mountains, forests and alpine tundra. It's known for the Trail Ridge Road and Old Fall River Road, drives that pass aspen trees and rivers. The Keyhole Route, a climb crossing vertical rock faces, leads up to Longs Peak, the park’s tallest mountain. A trail surrounds Bear Lake, offering views of the surrounding peaks.",
    latitude: 40.3428,
    longitude: -105.6836,
    images: [
      {
        url: "https://images.unsplash.com/photo-1563810486-4e5904d9c79e?q=80&w=1200",
        altText: "Rocky Mountain Peak and Lake",
        caption: "Bear Lake reflecting the rugged peaks of the Continental Divide."
      },
      {
        url: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=1200",
        altText: "Elk in Rocky Mountain National Park",
        caption: "A large bull elk standing in Moraine Park during the autumn rut."
      }
    ],
    activities: ["Hiking", "Scenic Drives", "Elk Viewing", "Camping", "Climbing", "Snowshoeing"],
    operatingHours: "Rocky Mountain National Park is open 24 hours a day, 365 days a year. Timed Entry Reservations are required in summer.",
    entranceFees: "$30 per vehicle (1-day pass), $35 per vehicle (7-day pass). Timed-entry permits have separate reservation fees.",
    directionsInfo: "Enter via Estes Park (East) or Grand Lake (West). The park is located about 70 miles northwest of Denver.",
    designation: "National Park",
    contacts: "Phone: (970) 586-1206 | Email: romo_information@nps.gov",
    weatherInfo: "High elevation brings dramatic shifts. Summer is warm in the mornings, with thunderstorms in afternoons. Winter is snowy and windy.",
    isPopular: false,
    featured: false,
    status: "Open"
  },
  {
    id: "olym",
    fullName: "Olympic National Park",
    states: "WA",
    description: "Olympic National Park is on Washington's Olympic Peninsula in the Pacific Northwest. The park has several distinct ecosystems, including the dramatic glacier-capped peaks of the Olympic Mountains, dense temperate rain forests (like the Hoh Rain Forest), and over 70 miles of wild Pacific coastline. It is a diverse wilderness offering hiking trails, tidepools, and hot springs.",
    latitude: 47.8021,
    longitude: -123.6044,
    images: [
      {
        url: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=1200",
        altText: "Ruby Beach tide pools and sea stacks",
        caption: "Towering sea stacks and driftwood at Ruby Beach on the Olympic coast."
      },
      {
        url: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?q=80&w=1200",
        altText: "Hoh Rain Forest mossy trees",
        caption: "Lush green ferns and moss-draped maple trees in the Hoh Rain Forest."
      }
    ],
    activities: ["Rainforest Hikes", "Tidepooling", "Camping", "Beach Walking", "Hot Springs", "Mountaineering"],
    operatingHours: "Open year-round. However, winter weather may cause temporary closures on Hurricane Ridge Road and Hoh Rain Forest Road.",
    entranceFees: "$30 per private vehicle, valid for 7 days. Annual Olympic Park pass is $55.",
    directionsInfo: "Accessible via U.S. 101, which loops around the peninsula. Port Angeles is the location of the main visitor center.",
    designation: "National Park",
    contacts: "Phone: (360) 565-3130 | Email: olym_info@nps.gov",
    weatherInfo: "Characterized by high rainfall (especially in the rainforests). Coast is damp and foggy. Mountains receive extreme winter snow.",
    isPopular: false,
    featured: false,
    status: "Open"
  },
  {
    id: "jotr",
    fullName: "Joshua Tree National Park",
    states: "CA",
    description: "Joshua Tree National Park is a vast protected area in southern California. It's characterized by rugged rock formations and stark desert landscapes. Named for the region’s twisted, bristled Joshua trees, the park straddles the high Mojave Desert and the low Colorado Desert. Key points of interest include Keys View, Arch Rock, and Skull Rock, surrounded by giant boulder piles popular with climbers.",
    latitude: 33.8734,
    longitude: -115.9010,
    images: [
      {
        url: "https://images.unsplash.com/photo-1500049242364-5f500807cdd7?q=80&w=1200",
        altText: "Joshua trees under a sunset sky",
        caption: "Spiky Joshua trees silhouetted against a brilliant pink Mojave sunset."
      },
      {
        url: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=1200",
        altText: "Rock climbing in Joshua Tree",
        caption: "Unique granite monzogranite boulders that attract climbers from around the globe."
      }
    ],
    activities: ["Rock Climbing", "Stargazing", "Hiking", "Camping", "Photography", "Desert Drives"],
    operatingHours: "Joshua Tree is open 24 hours a day, 365 days a year. Visitor centers operate daily during daytime hours.",
    entranceFees: "$30 per private vehicle, valid for 7 days. $25 per motorcycle. $15 per individual.",
    directionsInfo: "Located east of Palm Springs, CA. Accessible via Interstate 10 or Highway 62. Entrances at Joshua Tree, Twentynine Palms, and Cottonwood.",
    designation: "National Park",
    contacts: "Phone: (760) 367-5500 | Email: jotr_info@nps.gov",
    weatherInfo: "Arid desert climate. Extremely hot in summer (often exceeding 100°F during the day). Winters and nights are cold, dropping into the 30s.",
    isPopular: false,
    featured: false,
    status: "Open"
  },
  {
    id: "grte",
    fullName: "Grand Teton National Park",
    states: "WY",
    description: "Grand Teton National Park is located in northwestern Wyoming. It encompasses the Teton mountain range, the 4,000-meter Grand Teton peak, and the valley known as Jackson Hole. It’s a popular destination for mountaineering, hiking, backcountry camping and fishing, with more than 200 miles of trails. Snake River floats offer mountain backdrops and views of bald eagles, moose, and beaver.",
    latitude: 43.7904,
    longitude: -110.6818,
    images: [
      {
        url: "https://images.unsplash.com/photo-1503925807954-4cae812d326f?q=80&w=1200",
        altText: "Grand Teton peak reflecting in Jenny Lake",
        caption: "The majestic granite spires of the Teton Range reflecting in Jenny Lake."
      },
      {
        url: "https://images.unsplash.com/photo-1494548162494-384bba4ab999?q=80&w=1200",
        altText: "Mormon Row Historic District",
        caption: "The iconic John Moulton barn on Mormon Row, framed by the peaks."
      }
    ],
    activities: ["Hiking", "Boating", "Wildlife Watching", "Camping", "River Floating", "Photography"],
    operatingHours: "Open 24 hours, 365 days. Jenny Lake Visitor Center is open from May through September. Most roads close seasonally in winter.",
    entranceFees: "$35 per vehicle. $30 per motorcycle. $20 per individual. Good for 7 days in Grand Teton only.",
    directionsInfo: "Located north of Jackson, WY. Bordered by Yellowstone National Park to the north via the John D. Rockefeller Parkway.",
    designation: "National Park",
    contacts: "Phone: (307) 739-3399 | Email: grte_info@nps.gov",
    weatherInfo: "Pleasant summers (70-80s°F). Winters are extremely cold and snowy, with snow cover lasting from November to April.",
    isPopular: false,
    featured: false,
    status: "Open"
  },
  {
    id: "brca",
    fullName: "Bryce Canyon National Park",
    states: "UT",
    description: "Bryce Canyon National Park, a sprawling reserve in southern Utah, is known for spire-shaped red rock formations, called hoodoos. The park's main road leads past the expansive Bryce Amphitheater, a hoodoo-filled depression lying below the Rim Trail hiking path. Overlooks include Sunrise Point, Sunset Point, Inspiration Point and Bryce Point. Prime viewing times are around sunup and sundown.",
    latitude: 37.5930,
    longitude: -112.1871,
    images: [
      {
        url: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?q=80&w=1200",
        altText: "Bryce Canyon hoodoos amphitheater",
        caption: "Hundreds of tall orange sandstone hoodoos filling the Bryce Amphitheater."
      },
      {
        url: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=1200",
        altText: "Snow on Bryce Canyon rock formations",
        caption: "Winter snow dusting the red rock hoodoos, providing a striking contrast."
      }
    ],
    activities: ["Hiking", "Stargazing", "Scenic Drives", "Camping", "Ranger Programs", "Horseback Riding"],
    operatingHours: "Bryce Canyon is open 24 hours a day, year-round. Visitor center hours vary seasonally.",
    entranceFees: "$35 per vehicle, $30 per motorcycle, $20 per pedestrian. Passes are valid for 7 days.",
    directionsInfo: "Accessible via UT-12 to UT-63. About 4 hours from Las Vegas or 4 hours from Salt Lake City.",
    designation: "National Park",
    contacts: "Phone: (435) 834-5322 | Email: brca_info@nps.gov",
    weatherInfo: "High elevation (8,000 ft) results in cooler summers (70s-80s°F). Winter brings snow and freezing temperatures.",
    isPopular: false,
    featured: false,
    status: "Open"
  }
];

// Weather API call using Open-Meteo (No API key needed)
export const fetchWeatherByCoords = async (latitude, longitude) => {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Weather fetch failed');
    
    const data = await response.json();
    const current = data.current;
    
    // Interpret weather code (WMO weather interpretation codes)
    const code = current.weather_code;
    let condition = "Sunny";
    let icon = "sun";
    
    if (code === 0) {
      condition = "Clear Sky";
      icon = "sun";
    } else if (code >= 1 && code <= 3) {
      condition = "Partly Cloudy";
      icon = "cloud-sun";
    } else if (code === 45 || code === 48) {
      condition = "Foggy";
      icon = "cloud-fog";
    } else if ((code >= 51 && code <= 55) || (code >= 61 && code <= 65)) {
      condition = "Raining";
      icon = "cloud-rain";
    } else if (code >= 71 && code <= 77) {
      condition = "Snowing";
      icon = "cloud-snow";
    } else if (code >= 80 && code <= 82) {
      condition = "Showers";
      icon = "cloud-drizzle";
    } else if (code >= 95) {
      condition = "Thunderstorm";
      icon = "cloud-lightning";
    }

    return {
      temp: Math.round(current.temperature_2m),
      feelsLike: Math.round(current.apparent_temperature),
      humidity: current.relative_humidity_2m,
      windSpeed: Math.round(current.wind_speed_10m),
      condition,
      icon,
      error: null
    };
  } catch (error) {
    console.error("Error fetching weather:", error);
    return {
      temp: null,
      feelsLike: null,
      humidity: null,
      windSpeed: null,
      condition: "N/A",
      icon: "cloud",
      error: "Weather data currently unavailable."
    };
  }
};

// National Park Service (NPS) API integration removed. Running in offline local database mode.

export const fetchParks = async (filters = {}) => {
  return filterLocalParks(FALLBACK_PARKS, filters);
};

export const fetchParkById = async (id) => {
  const localPark = FALLBACK_PARKS.find(park => park.id.toLowerCase() === id.toLowerCase());
  if (localPark) return localPark;
  throw new Error("Park not found.");
};

// Internal helper to filter the static 12-park dataset
const filterLocalParks = (parks, filters) => {
  const { query = '', state = '', activity = '' } = filters;
  let result = [...parks];

  if (query) {
    const cleanQ = query.toLowerCase().trim();
    result = result.filter(park => 
      park.fullName.toLowerCase().includes(cleanQ) || 
      park.description.toLowerCase().includes(cleanQ) ||
      park.states.toLowerCase().includes(cleanQ)
    );
  }

  if (state) {
    const cleanState = state.toLowerCase().trim();
    result = result.filter(park => 
      park.states.toLowerCase().includes(cleanState)
    );
  }

  if (activity) {
    const cleanAct = activity.toLowerCase().trim();
    result = result.filter(park => 
      park.activities.some(act => act.toLowerCase().includes(cleanAct))
    );
  }

  return result;
};
