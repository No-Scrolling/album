// The browser demo's photo library: 500 photos from Picsum (https://picsum.photos) and a few videos
// from Wikimedia Commons, in place of the phone's media library. Rotations and deletions last until
// the page reloads.

// [Picsum ID, width, height] for each photo, so the library is ready without a network request.
const PHOTOS = [[0,5000,3333],[1,5000,3333],[2,5000,3333],[3,5000,3333],[4,5000,3333],[5,5000,3334],[6,5000,3333],[7,4728,3168],[8,5000,3333],[9,5000,3269],[10,2500,1667],[11,2500,1667],[12,2500,1667],[13,2500,1667],[14,2500,1667],[15,2500,1667],[16,2500,1667],[17,2500,1667],[18,2500,1667],[19,2500,1667],[20,3670,2462],[21,3008,2008],[22,4434,3729],[23,3887,4899],[24,4855,1803],[25,5000,3333],[26,4209,2769],[27,3264,1836],[28,4928,3264],[29,4000,2670],[30,1280,901],[31,3264,4912],[32,4032,3024],[33,5000,3333],[34,3872,2592],[35,2758,3622],[36,4179,2790],[37,2000,1333],[38,1280,960],[39,3456,2304],[40,4106,2806],[41,1280,805],[42,3456,2304],[43,1280,831],[44,4272,2848],[45,4592,2576],[46,3264,2448],[47,4272,2848],[48,5000,3333],[49,1280,792],[50,4608,3072],[51,5000,3333],[52,1280,853],[53,1280,1280],[54,3264,2176],[55,4608,3072],[56,2880,1920],[57,2448,3264],[58,1280,853],[59,2464,1632],[60,1920,1200],[61,3264,2448],[62,2000,1333],[63,5000,2813],[64,4326,2884],[65,4912,3264],[66,3264,2448],[67,2848,4288],[68,4608,3072],[69,4912,3264],[70,3011,2000],[71,5000,3333],[72,3000,2000],[73,5000,3333],[74,4288,2848],[75,1999,2998],[76,4912,3264],[77,1631,1102],[78,1584,2376],[79,2000,3011],[80,3888,2592],[81,5000,3250],[82,1500,997],[83,2560,1920],[84,1280,848],[85,1280,774],[87,1280,960],[88,1280,1707],[89,4608,2592],[90,3000,1992],[91,3504,2336],[92,3568,2368],[93,2000,1334],[94,2133,1200],[95,2048,2048],[96,4752,3168],[98,3264,2176],[99,4912,3264],[100,2500,1656],[101,2621,1747],[102,4320,3240],[103,2592,1936],[104,3840,2160],[106,2592,1728],[107,5000,3333],[108,2000,1333],[109,4287,2392],[110,5000,3333],[111,4400,2656],[112,4200,2800],[113,4168,2464],[114,3264,2448],[115,1500,1000],[116,3504,2336],[117,1544,1024],[118,1500,1000],[119,3264,2176],[120,4928,3264],[121,1600,1067],[122,4147,2756],[123,4928,3264],[124,3504,2336],[125,1500,1000],[126,4272,2511],[127,4032,2272],[128,3823,2549],[129,4910,3252],[130,3807,2538],[131,4698,3166],[132,1600,1066],[133,2742,1828],[134,4928,3264],[135,2560,1920],[136,4032,2272],[137,4752,3168],[139,3465,3008],[140,2448,2448],[141,2048,1365],[142,4272,2848],[143,3600,2385],[144,4912,2760],[145,4288,2848],[146,5000,3333],[147,2448,2448],[149,3454,2288],[151,4288,3216],[152,3888,2592],[153,4763,3155],[154,3264,2176],[155,3264,2176],[156,2177,3264],[157,5000,3914],[158,4836,3224],[159,5000,2460],[160,3200,2119],[161,4240,2832],[162,1500,998],[163,2000,1333],[164,1200,800],[165,2000,1333],[166,1280,720],[167,2896,1944],[168,1920,1280],[169,2500,1662],[170,2500,1667],[171,2048,1536],[172,2000,1325],[173,1200,737],[174,1600,589],[175,2896,1944],[176,2500,1662],[177,2515,1830],[178,2592,1936],[179,2048,1365],[180,2400,1600],[181,1920,1189],[182,2896,1944],[183,2316,1544],[184,4288,2848],[185,3995,2662],[186,2048,1275],[187,4000,2667],[188,2896,1936],[189,2048,1536],[190,2048,1365],[191,2560,1707],[192,2352,2352],[193,3578,2451],[194,2000,1325],[195,768,1024],[196,2048,1536],[197,4272,2848],[198,3456,2304],[199,2592,1728],[200,1920,1280],[201,5000,3333],[202,2392,1260],[203,4032,3024],[204,5000,3333],[206,2880,1800],[208,2002,1280],[209,1920,1280],[210,1920,1280],[211,1920,1280],[212,2000,1394],[213,4928,3264],[214,2729,2047],[215,3264,2448],[216,2500,1667],[217,4000,2590],[218,4752,3168],[219,5000,3333],[220,3872,2416],[221,1440,879],[222,1800,977],[223,4912,3264],[225,1500,979],[227,1024,683],[228,4608,3456],[229,2300,1533],[230,1500,1500],[231,4088,2715],[232,3000,1987],[233,1280,857],[234,2048,2048],[235,5000,3333],[236,2592,1944],[237,3500,2095],[238,2560,1440],[239,1739,1391],[240,2972,1932],[241,3456,2304],[242,1891,1280],[243,2300,1533],[244,4288,2848],[247,3264,2168],[248,3872,2592],[249,3000,2000],[250,4928,3264],[251,5000,3333],[252,5000,3281],[253,2448,3264],[254,4272,2848],[255,4592,3064],[256,2000,697],[257,5000,3333],[258,4608,3072],[259,3264,2448],[260,1500,2250],[261,2200,1650],[263,3429,5000],[264,4912,3264],[265,3264,2448],[266,4608,2592],[267,3796,2541],[268,4228,2773],[269,4608,3072],[270,5000,3320],[271,4608,3072],[272,1920,1280],[273,2106,1534],[274,3824,2520],[275,4288,2848],[276,4250,2801],[277,5000,3333],[278,5000,3333],[279,5000,3333],[280,5000,3334],[281,4928,3264],[282,5000,3333],[283,3823,2538],[284,2048,1365],[287,4288,2848],[288,3888,2592],[289,2800,1508],[290,3456,2304],[291,3264,2176],[292,3852,2556],[293,5000,3333],[294,3753,2309],[295,4272,2848],[296,3072,2048],[297,5000,3224],[299,5000,3288],[300,4272,2848],[301,4752,3168],[302,1728,1080],[304,5000,3324],[305,4928,3264],[306,1024,768],[307,5000,3333],[308,1536,1024],[309,3872,2592],[310,4928,3264],[311,1000,563],[312,3888,2592],[313,3888,2592],[314,4608,3072],[315,2100,1500],[316,4000,2667],[317,1935,1089],[318,3264,2448],[319,5000,2542],[320,2689,1795],[321,1920,713],[322,5000,3333],[323,3831,2554],[324,3888,2592],[325,4928,3264],[326,4928,3264],[327,4442,2961],[328,3264,2448],[329,5000,3333],[330,4272,2848],[331,3648,2432],[334,2304,1536],[335,2249,1499],[336,1600,1060],[337,1572,1179],[338,2000,1333],[339,4752,3168],[340,4752,3168],[341,5000,3337],[342,2896,1944],[343,2304,1536],[344,3843,2591],[345,5000,3333],[347,5000,3334],[348,3872,2592],[349,3264,2176],[350,5000,3338],[351,3994,2443],[352,3264,2176],[353,5000,2806],[354,3800,2850],[355,5000,3360],[356,3264,2448],[357,3888,2592],[358,2592,1728],[360,1925,1280],[361,5000,3333],[362,4438,2954],[363,4802,3202],[364,5000,2917],[365,5000,3333],[366,4000,3000],[367,4928,3264],[368,4896,3264],[369,4692,3128],[370,4928,3264],[371,5000,3333],[372,4871,3247],[373,4896,3264],[374,3888,2592],[375,5000,3333],[376,5000,3324],[377,4884,3256],[378,5000,3333],[379,2000,1328],[380,4080,2710],[381,5000,3419],[382,3264,2448],[383,4288,2848],[384,5000,3333],[385,5000,3333],[386,4320,2432],[387,5000,3333],[388,4288,2848],[389,4562,3042],[390,5000,3333],[391,2980,2151],[392,5000,3333],[393,2560,1707],[395,4080,2720],[396,5000,3333],[397,4475,2984],[398,4912,3264],[399,2048,1365],[400,5000,3333],[401,5000,3333],[402,1200,715],[403,3997,2665],[404,3264,2176],[405,3000,1688],[406,4134,2738],[407,4272,2848],[408,2909,1934],[409,4368,2912],[410,2048,1353],[411,5000,2358],[412,5000,3337],[413,2666,1500],[415,5000,3333],[416,1280,853],[417,2896,1944],[418,3264,2391],[419,3456,2304],[420,4825,3217],[421,5000,3333],[423,5000,3333],[424,2048,1536],[425,959,635],[426,4272,2848],[427,4272,2848],[428,2529,1581],[429,4128,2322],[430,5000,3333],[431,5000,3334],[432,5000,3333],[433,4752,3168],[434,4928,3264],[435,1200,800],[436,2580,1716],[437,4128,2716],[439,5000,3334],[440,3888,2592],[441,4219,2802],[442,1909,1262],[443,3008,2000],[444,4288,2848],[445,4256,2819],[446,3072,1728],[447,1280,853],[448,5000,3333],[449,4928,3264],[450,4288,2848],[451,1545,1024],[452,4096,2722],[453,2048,1365],[454,4403,2476],[455,2376,1782],[456,3823,2549],[457,4896,2760],[458,5000,3333],[459,2310,1534],[460,4476,2984],[461,4256,2832],[464,3198,2230],[465,4928,3264],[466,3264,2176],[467,5000,3333],[468,5000,3337],[469,3008,2000],[471,3264,1824],[472,5000,3333],[473,5000,3333],[474,4288,2848],[475,4288,2848],[476,5000,3333],[477,4919,3258],[478,5000,3333],[479,5000,3125],[480,3888,2592],[481,5000,3333],[482,5000,3333],[483,3248,1827],[484,4288,2848],[485,4084,2713],[486,3409,5000],[487,4032,3024],[488,1772,1181],[490,5000,3306],[491,5000,4061],[492,5000,3324],[493,3872,2592],[494,5000,3334],[495,5000,3333],[496,4288,2848],[497,4896,2760],[498,5000,3333],[499,5000,3333],[500,2048,1365],[501,3891,2585],[502,1920,1280],[503,5000,3333],[504,5000,3333],[505,2000,1333],[506,4561,3421],[507,3882,2912],[508,2955,3892],[509,4608,3456],[510,4326,3245],[511,4608,3456],[512,3434,4340],[513,4373,3280],[514,3179,4238],[515,4585,3439],[516,3008,2000],[517,5000,3333],[518,2500,1667],[519,4761,3174],[520,3333,5000],[521,5000,3333],[522,1500,2000],[523,3920,1776],[524,5000,3333],[525,5000,3333],[526,4000,3000],[527,4000,3000],[528,4000,3000]];
// [name, width, height, duration in ms, video, 960 px poster] for freely licensed Commons clips.
const VIDEOS = [
  ["203 Seljalandsfoss long exposure timelapse Video by Giles Laurent", 3840, 2160, 5171, "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7e/203_Seljalandsfoss_long_exposure_timelapse_Video_by_Giles_Laurent.webm/203_Seljalandsfoss_long_exposure_timelapse_Video_by_Giles_Laurent.webm.720p.vp9.webm", "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/203_Seljalandsfoss_long_exposure_timelapse_Video_by_Giles_Laurent.webm/960px-203_Seljalandsfoss_long_exposure_timelapse_Video_by_Giles_Laurent.webm.jpg"],
  ["204 Írárfoss long exposure timelapse Video by Giles Laurent", 3840, 2160, 7007, "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4e/204_%C3%8Dr%C3%A1rfoss_long_exposure_timelapse_Video_by_Giles_Laurent.webm/204_%C3%8Dr%C3%A1rfoss_long_exposure_timelapse_Video_by_Giles_Laurent.webm.720p.vp9.webm", "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/204_%C3%8Dr%C3%A1rfoss_long_exposure_timelapse_Video_by_Giles_Laurent.webm/960px-204_%C3%8Dr%C3%A1rfoss_long_exposure_timelapse_Video_by_Giles_Laurent.webm.jpg"],
  ["Adriatic Sea waves", 720, 1280, 10320, "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e9/Adriatic_Sea_waves.ogg/Adriatic_Sea_waves.ogg.720p.vp9.webm", "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Adriatic_Sea_waves.ogg/500px-Adriatic_Sea_waves.ogg.jpg"],
  ["Ocean waves at Lækjavik beach, Iceland", 1920, 1080, 8661, "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9b/Ocean_waves_at_L%C3%A6kjavik_beach%2C_Iceland.webm/Ocean_waves_at_L%C3%A6kjavik_beach%2C_Iceland.webm.720p.vp9.webm", "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Ocean_waves_at_L%C3%A6kjavik_beach%2C_Iceland.webm/960px-Ocean_waves_at_L%C3%A6kjavik_beach%2C_Iceland.webm.jpg"],
  ["Strong waves from hurricane Erin at white crest beach, Wellfleet, MA august 22, 2025", 1920, 1080, 16933, "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/87/Strong_waves_from_hurricane_Erin_at_white_crest_beach%2C_Wellfleet%2C_MA_august_22%2C_2025.webm/Strong_waves_from_hurricane_Erin_at_white_crest_beach%2C_Wellfleet%2C_MA_august_22%2C_2025.webm.720p.vp9.webm", "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Strong_waves_from_hurricane_Erin_at_white_crest_beach%2C_Wellfleet%2C_MA_august_22%2C_2025.webm/960px-Strong_waves_from_hurricane_Erin_at_white_crest_beach%2C_Wellfleet%2C_MA_august_22%2C_2025.webm.jpg"],
  ["Sunset timelapse Lake Huron looking west from Port Albert", 1280, 720, 28377, "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/ae/Sunset_timelapse_Lake_Huron_looking_west_from_Port_Albert.webm/Sunset_timelapse_Lake_Huron_looking_west_from_Port_Albert.webm.720p.vp9.webm", "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Sunset_timelapse_Lake_Huron_looking_west_from_Port_Albert.webm/960px-Sunset_timelapse_Lake_Huron_looking_west_from_Port_Albert.webm.jpg"],
  ["Water waves in Herzliya beach", 1920, 1080, 12563, "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/09/Water_waves_in_Herzliya_beach.webm/Water_waves_in_Herzliya_beach.webm.720p.vp9.webm", "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Water_waves_in_Herzliya_beach.webm/960px-Water_waves_in_Herzliya_beach.webm.jpg"],
  ["Waves at Hikkaduwa beach, Sri Lanka", 720, 556, 7018, "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/16/Waves_at_Hikkaduwa_beach%2C_Sri_Lanka.webm/Waves_at_Hikkaduwa_beach%2C_Sri_Lanka.webm.480p.vp9.webm", "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Waves_at_Hikkaduwa_beach%2C_Sri_Lanka.webm/500px-Waves_at_Hikkaduwa_beach%2C_Sri_Lanka.webm.jpg"],
  ["Zeitraffer vom Sonnenuntergang über dem Meer (Juli 2024)", 4928, 3264, 19000, "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b2/Zeitraffer_vom_Sonnenuntergang_%C3%BCber_dem_Meer_%28Juli_2024%29.webm/Zeitraffer_vom_Sonnenuntergang_%C3%BCber_dem_Meer_%28Juli_2024%29.webm.720p.vp9.webm", "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Zeitraffer_vom_Sonnenuntergang_%C3%BCber_dem_Meer_%28Juli_2024%29.webm/960px-Zeitraffer_vom_Sonnenuntergang_%C3%BCber_dem_Meer_%28Juli_2024%29.webm.jpg"],
];
// Where the videos sit among the newest-first photos.
const VIDEO_POSITIONS = [4, 23, 51, 88, 130, 190, 260, 340, 430];
const PHOTO_ACCESS = new Set(["photos", "videos", "photos-and-videos"]);
const LOOK_AHEAD = 96;
// Full-size photos are fetched at the screen's width on their longest side.
const FULL_SIZE = 1080;
// The full-size photos of the cells last shown, fetched once scrolling pauses so they open instantly.
const FULL_AHEAD = 12;
const SCROLL_PAUSE_MS = 400;

// Picsum allows cross-origin requests and caches images, so they skip Ink's network proxy.
async function picsum(id, width, height, signal) {
  const response = await fetch(`https://picsum.photos/id/${id}/${Math.max(1, Math.round(width))}/${Math.max(1, Math.round(height))}`, { signal });
  if (!response.ok) throw new Error(`Picsum returned ${response.status}`);
  return response.blob();
}

export default function albumModules({ NativeError, send, storeMediaPreview, modules }) {
  const now = Math.floor(Date.now() / 1000);
  // Picsum's neighbouring IDs often come from one shoot, so mix them in a fixed order, then spread
  // the photos over the last few months, newest first.
  const photos = PHOTOS.toSorted(([a], [b]) => Math.imul(a, 2654435761) - Math.imul(b, 2654435761))
    .map(([id, width, height]) => ({
      id: `image:${id}`, src: `ink-media://image/${id}?modified=0`, name: `IMG_${String(id).padStart(4, "0")}.jpg`,
      mimeType: "image/jpeg", width, height,
    }));
  VIDEOS.forEach(([name, width, height, duration], index) => photos.splice(VIDEO_POSITIONS[index], 0, {
    id: `video:${index + 1}`, src: `ink-media://video/${index + 1}?modified=0`, name: `${name}.webm`,
    mimeType: "video/webm", width, height, duration,
  }));
  let library = photos.map((item, index) => ({ ...item, added: now - index * 4 * 3600 }));
  let version = 1;
  const rotations = new Map();
  // Each item's preview download, shared by page requests and look-ahead.
  const previews = new Map();

  const changed = () => send({ type: "media-changed", data: { version: String(++version) } });
  const find = id => {
    const item = library.find(entry => entry.id === id);
    if (!item) throw new NativeError("unavailable", "This photo is no longer in the library");
    return item;
  };
  // Picsum serves the unrotated photo, so ask for it at the unrotated aspect ratio.
  const unrotated = item => (rotations.get(item.id) ?? 0) % 180 ? [item.height, item.width] : [item.width, item.height];

  async function photo(item, scale, signal) {
    const [width, height] = unrotated(item);
    if (item.id.startsWith("video:")) {
      // Commons serves fixed thumbnail widths; use the small one for grid previews.
      const poster = VIDEOS[Number(item.id.slice(6)) - 1][5];
      const response = await fetch(width * scale <= 120 ? poster.replace("/960px-", "/120px-") : poster, { signal });
      if (!response.ok) throw new Error(`Wikimedia returned ${response.status}`);
      return response.blob();
    }
    const blob = await picsum(item.id.slice(6), width * scale, height * scale, signal);
    const turns = rotations.get(item.id) ?? 0;
    if (!turns) return blob;
    const bitmap = await createImageBitmap(blob);
    const canvas = new OffscreenCanvas(turns % 180 ? bitmap.height : bitmap.width, turns % 180 ? bitmap.width : bitmap.height);
    const context = canvas.getContext("2d");
    context.translate(canvas.width / 2, canvas.height / 2);
    context.rotate(turns * Math.PI / 180);
    context.drawImage(bitmap, -bitmap.width / 2, -bitmap.height / 2);
    bitmap.close();
    return canvas.convertToBlob({ type: "image/jpeg", quality: 0.9 });
  }

  // Like Android, give each item its tiny grid preview before the app can show it.
  function warm(items) {
    return Promise.all(items.map(item => {
      let preview = previews.get(item.src);
      if (!preview) {
        const [width, height] = unrotated(item);
        preview = photo(item, 64 / Math.min(width, height)).then(blob => storeMediaPreview(item.src, blob));
        preview.catch(() => previews.delete(item.src));
        previews.set(item.src, preview);
      }
      return preview.catch(() => {});
    }));
  }

  // A phone decodes full-size photos from local storage; here they come over the network, so the
  // photos on screen are fetched while the grid is still.
  const fullPhotos = new Map();
  let recent = [];
  let pause = 0;
  function full(item) {
    let blob = fullPhotos.get(item.src);
    if (!blob) {
      blob = photo(item, Math.min(1, FULL_SIZE / Math.max(item.width, item.height)));
      blob.catch(() => fullPhotos.delete(item.src));
      fullPhotos.set(item.src, blob);
      // Keep the most recent photos only.
      while (fullPhotos.size > FULL_AHEAD * 2) fullPhotos.delete(fullPhotos.keys().next().value);
    }
    return blob;
  }
  function shown(item) {
    recent = [...recent.filter(entry => entry !== item.src), item.src].slice(-FULL_AHEAD);
    clearTimeout(pause);
    pause = setTimeout(() => {
      for (const src of recent) {
        const entry = library.find(candidate => candidate.src === src);
        if (entry) full(entry).catch(() => {});
      }
    }, SCROLL_PAUSE_MS);
  }

  const allowsPhotos = ({ permission }) => PHOTO_ACCESS.has(permission);
  return {
    permissions: {
      ...modules.permissions,
      async status(payload) { return allowsPhotos(payload) ? "granted" : modules.permissions.status(payload); },
      async request(payload) { return allowsPhotos(payload) ? "granted" : modules.permissions.request(payload); },
    },
    files: {
      async "media-list"({ kind, ids, cursor, limit, previews: withPreviews }) {
        let items = kind === "all" ? library : library.filter(item => item.id.startsWith(`${kind}:`));
        if (ids) {
          const wanted = new Set(ids);
          items = items.filter(item => wanted.has(item.id));
        }
        const start = Number(cursor ?? 0);
        const page = items.slice(start, start + limit);
        if (withPreviews) {
          await warm(page);
          // Fetching previews over the network is slower than reading them from the phone, so the
          // next pages start before the app asks for them.
          void warm(items.slice(start + limit, start + limit + LOOK_AHEAD));
        }
        return JSON.stringify({ items: page, nextCursor: start + limit < items.length ? String(start + limit) : null, version: String(version) });
      },
      async "media-counts"({ groups }) {
        const present = new Set(library.map(item => item.id));
        const counts = Object.fromEntries(Object.entries(groups).map(([id, members]) => [id, members.filter(member => present.has(member)).length]));
        const videos = library.filter(item => item.id.startsWith("video:")).length;
        return JSON.stringify({ all: library.length, image: library.length - videos, video: videos, groups: counts });
      },
      async "media-previews"({ ids }) {
        const wanted = new Set(ids);
        await warm(library.filter(item => wanted.has(item.id)));
        return String(ids.length);
      },
      async "media-watch"() { return ""; },
      async "media-unwatch"() { return ""; },
      async "media-delete"({ ids }) {
        const doomed = new Set(ids);
        library = library.filter(item => !doomed.has(item.id));
        changed();
        return JSON.stringify(ids);
      },
      async "media-rotate"({ id, degrees }) {
        const item = find(id);
        rotations.set(id, ((rotations.get(id) ?? 0) + degrees) % 360);
        const [width, height] = degrees % 180 ? [item.height, item.width] : [item.width, item.height];
        const updated = { ...item, width, height, src: `ink-media://image/${id.slice(6)}?modified=${++version}` };
        library = library.map(entry => entry.id === id ? updated : entry);
        changed();
        return JSON.stringify(updated);
      },
      // Plays `content://media/external/video/media/<id>` addresses from the Commons clips.
      async video({ source }) {
        const index = Number(source.split("/").pop()) - 1;
        if (!VIDEOS[index]) throw new NativeError("unavailable", "This video is no longer in the library");
        return VIDEOS[index][4];
      },
      // Serves `ink-media://image/<id>` sources: thumbnails at the size Ink draws them, like
      // Android's, and full-size photos from memory when they were fetched ahead.
      async image({ source }, { signal, target }) {
        const url = new URL(source);
        const item = find(`${url.hostname}:${url.pathname.slice(1)}`);
        if (url.searchParams.has("full")) return full(item);
        shown(item);
        const scale = Math.min(1, Math.max((target?.width ?? item.width) / item.width, (target?.height ?? item.height) / item.height));
        return photo(item, scale, signal);
      },
    },
  };
}
