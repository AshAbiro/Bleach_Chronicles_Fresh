const { useEffect, useMemo, useRef, useState } = React;
const html = htm.bind(React.createElement);

const chapterSectionMap = {
  documentary: "reel",
  story: "story",
  arcs: "story",
  timeline: "story",
  episodes: "story",
  spotlights: "characters",
  characters: "characters",
  tracker: "characters",
  codex: "lore",
  map: "lore",
  factions: "lore",
  staff: "studio",
  quotes: "studio",
  credits: "studio",
  ost: "media",
  gallery: "media",
  streaming: "media",
  quiz: "extras",
  privacy: "extras"
};

const chapterOrder = ["reel", "story", "characters", "lore", "studio", "media", "extras"];

const chapterIndexMap = {
  reel: 0,
  story: 1,
  characters: 2,
  lore: 3,
  studio: 4,
  media: 5,
  extras: 6
};

const arcData = [
  {
    era: "Substitute",
    title: "Substitute Soul Reaper",
    theme: "Awakening & Duty",
    description: "Rukia transfers her powers to Ichigo, who becomes a substitute Soul Reaper in Karakura.",
    key: "Early Hollow battles, Uryu rivalry, Urahara training, and Rukia's arrest.",
    image: "assets/images/remote/arc-substitute.jpg"
  },
  {
    era: "Soul Society",
    title: "Soul Society Invasion",
    theme: "Justice & Loyalty",
    description: "Ichigo's crew infiltrates Seireitei to rescue Rukia, clashing with lieutenants and captains.",
    key: "Bankai training, Ichigo vs Kenpachi and Byakuya, Aizen's betrayal revealed.",
    image: "assets/images/remote/arc-society.jpg"
  },
  {
    era: "Arrancar",
    title: "Hueco Mundo",
    theme: "Power & Instinct",
    description: "Arrancar and the Espada emerge as Aizen escalates the war and targets Ichigo's friends.",
    key: "Visored training, Orihime taken, Grimmjow duels, Ulquiorra showdown.",
    image: "assets/images/remote/arc-arrancar.jpg"
  },
  {
    era: "Fake Karakura",
    title: "War in the Real World",
    theme: "War & Sacrifice",
    description: "Aizen brings the war to the human world as captains battle the remaining Espada.",
    key: "Yamamoto's stand, Aizen's final fight, Final Getsuga, Ichigo loses his powers.",
    image: "assets/images/remote/arc-karakura.jpg"
  },
  {
    era: "Fullbring",
    title: "The Lost Agent",
    theme: "Identity & Trust",
    description: "Powerless Ichigo joins Xcution to gain Fullbring, then faces Ginjo's betrayal.",
    key: "Fullbring training, Ginjo reveal, Soul Reaper powers restored.",
    image: "assets/images/remote/arc-fullbring.jpg"
  },
  {
    era: "Blood War",
    title: "Thousand-Year Blood War",
    theme: "Legacy & Fate",
    description: "The Wandenreich Quincy invade, steal Bankai, and devastate Soul Society.",
    key: "Yamamoto falls, Zero Division rises, Ichigo's heritage, final battle with Yhwach.",
    image: "assets/images/remote/arc-bloodwar.jpg"
  }
];

const factionData = [
  {
    name: "Soul Reapers",
    role: "Protectors of the balance between worlds.",
    vibe: "Honorable discipline"
  },
  {
    name: "Hollows",
    role: "Spirits consumed by hunger, evolving into Menos and Arrancar.",
    vibe: "Predatory chaos"
  },
  {
    name: "Quincy",
    role: "Spiritual archers who erase Hollows.",
    vibe: "Cold strategy"
  },
  {
    name: "Humans",
    role: "Gifted humans with Fullbring abilities.",
    vibe: "Hidden power"
  }
];

const quoteData = [
  {
    quote: "Do you hear it? The sound of my footsteps...They are the bells that toll for the king of the three worlds.",
    by: "Yhwach"
  },
  {
    quote: "Conflict is such an unpleasant affair.",
    by: "Yhwach"
  },
  {
    quote: "The more you turn your blade against me, the more you will fall into despair.",
    by: "Yhwach"
  },
  {
    quote: "If you cannot understand it, allow me to explain. Nobody can take anything away from me.",
    by: "Yhwach"
  },
  {
    quote: "I am Yhwach. The man who will rob you of everything.",
    by: "Yhwach"
  },
  {
    quote: "I envy because of the heart. I glutton because of the heart. I covet because of the heart. I am prideful because of the heart. I sloth because of the heart. I rage because of the heart. Because of the heart, I lust for everything about you.",
    by: "Bleach Volume Poem"
  },
  {
    quote: "You, without sin, are like the sun. You, even with sin, are like the sun.",
    by: "Bleach Volume Poem"
  },
  {
    quote: "You didn't fail. You found another way that didn't work...Stay with me now.",
    by: "Bleach Manga"
  },
  {
    quote: "Yes, we have no destiny. Only those swallowed up by ignorance and fear who take false steps shall plunge us into the muddy waters called destiny.",
    by: "Bleach Manga"
  },
  {
    quote: "We are nothingness. Our head is a void. And without anything around us, we are nothing. We become what we perceive.",
    by: "Ulquiorra Cifer"
  }
];

const galleryData = [
  {
    title: "Ichigo Hero Pose",
    detail: "Resolve under the moon",
    image: "assets/images/gallery/ichigo-hero-pose.jpg"
  },
  {
    title: "Ichigo + Rukia",
    detail: "Partners in the living world",
    image: "assets/images/gallery/ichigo-rukia-duo.jpg"
  },
  {
    title: "Seireitei Skyline",
    detail: "Soul Society stronghold",
    image: "assets/images/gallery/seireitei-skyline.jpg"
  },
  {
    title: "Hueco Mundo",
    detail: "The white desert",
    image: "assets/images/gallery/hueco-mundo-desert.jpg"
  },
  {
    title: "Las Noches",
    detail: "Arrancar base",
    image: "assets/images/gallery/las-noches-arrancar-base.jpg"
  },
  {
    title: "Quincy Symbol",
    detail: "Wandenreich mark",
    image: "assets/images/gallery/quincy-symbol-wandenreich.jpg"
  },
  {
    title: "Zanpakuto Close-Up",
    detail: "Blade spirit focus",
    image: "assets/images/gallery/zanpakuto-close-up.jpg"
  },
  {
    title: "Gotei 13",
    detail: "Captain lineup",
    image: "assets/images/gallery/gotei-13-captains-lineup.jpg"
  }
];

const wallpaperData = [
  {
    title: "Ichigo",
    detail: "Substitute Soul Reaper",
    file: "assets/images/live wallpater/Ichigo.mp4"
  },
  {
    title: "Ichigo (Variant)",
    detail: "Blood War Surge",
    file: "assets/images/live wallpater/Ichigo 2.mp4"
  },
  {
    title: "Ichigo (Demon)",
    detail: "Hollow Manifest",
    file: "assets/images/live wallpater/Ichigo Demon.mp4"
  },
  {
    title: "Ichigo (Hueco Mundo)",
    detail: "Hueco Mundo Strike",
    file: "assets/images/live wallpater/Ichigo Heco Mundo.mp4"
  },
  {
    title: "Aizen",
    detail: "Kyoka Suigetsu",
    file: "assets/images/live wallpater/Aizen.mp4"
  },
  {
    title: "Aizen (Alt)",
    detail: "Hogyoku Echo",
    file: "assets/images/live wallpater/Aizen ..mp4"
  },
  {
    title: "Byakuya",
    detail: "Senbonzakura",
    file: "assets/images/live wallpater/Byakuya.mp4"
  },
  {
    title: "Rukia",
    detail: "Sode no Shirayuki",
    file: "assets/images/live wallpater/Rukiya.mp4"
  },
  {
    title: "Yamamoto",
    detail: "Ryujin Jakka",
    file: "assets/images/live wallpater/Yamamoto.mp4"
  }
];

const galleryItems = [
  ...galleryData,
  ...wallpaperData.map((wallpaper) => ({
    title: `${wallpaper.title} Live`,
    detail: wallpaper.detail,
    video: wallpaper.file
  }))
];

const heroWallpaper = wallpaperData[0];

const getCharacterWallpaper = (name) => {
  const value = name.toLowerCase();
  if (value.includes("ichigo")) return wallpaperData[0]?.file;
  if (value.includes("aizen")) return wallpaperData[4]?.file;
  if (value.includes("byakuya")) return wallpaperData[6]?.file;
  if (value.includes("rukia")) return wallpaperData[7]?.file;
  if (value.includes("yamamoto")) return wallpaperData[8]?.file;
  return null;
};



const tybwHeroSlides = [
  {
    image: "assets/images/gallery/Hero background.jpg",
    alt: "Soul Society skyline under Quincy assault"
  },
  {
    image: "assets/images/gallery/TYBW keyframes.jpg",
    alt: "Thousand-Year Blood War keyframe battle"
  },
  {
    image: "assets/images/gallery/palace 2.jpg",
    alt: "Soul King Palace warfront"
  },
  {
    image: "assets/images/gallery/Yhwach.jpg",
    alt: "Yhwach commands the Wandenreich"
  }
];

const legacyStats = [
  { label: "Manga copies sold", value: 130, suffix: "M+" },
  { label: "Anime episodes", value: 366, suffix: "" },
  { label: "Theatrical films", value: 4, suffix: "" },
  { label: "Legacy years", value: 20, suffix: "+" }
];

const legacyTimeline = [
  { year: "2004", label: "TV premiere begins" },
  { year: "2006-2010", label: "Four theatrical films" },
  { year: "2022", label: "TYBW Cour 1 premieres" },
  { year: "2023-2024", label: "Blood War escalates" }
];

const spotlightCharacters = [
  {
    name: "Ichigo Kurosaki",
    role: "Bankai Awakening",
    power: "Dual Zangetsu",
    aura: "rgba(242, 193, 78, 0.55)",
    image: "assets/images/gallery/ichigo hero.jpg"
  },
  {
    name: "Kenpachi Zaraki",
    role: "11th Division Captain",
    power: "Limitless combat instinct",
    aura: "rgba(227, 93, 47, 0.6)",
    image: "assets/images/gallery/Zaraki Kenpachi.jpg"
  },
  {
    name: "Yhwach",
    role: "Wandenreich Emperor",
    power: "The Almighty",
    aura: "rgba(96, 182, 255, 0.5)",
    image: "assets/images/gallery/Yhwach.jpg"
  },
  {
    name: "Sosuke Aizen",
    role: "Hueco Mundo Architect",
    power: "Kyoka Suigetsu",
    aura: "rgba(166, 120, 255, 0.45)",
    image: "assets/images/gallery/Sosuke aizen.jpg"
  }
];

const arcScrollData = [
  {
    title: "Agent of the Shinigami",
    range: "Episodes 1-20",
    image: "assets/images/remote/arc-substitute.jpg"
  },
  {
    title: "Soul Society: Sneak Entry",
    range: "Episodes 21-41",
    image: "assets/images/gallery/seireitei-skyline.jpg"
  },
  {
    title: "Soul Society: Rescue",
    range: "Episodes 42-63",
    image: "assets/images/remote/arc-society.jpg"
  },
  {
    title: "The Bount",
    range: "Episodes 64-91",
    image: "assets/images/remote/arc-karakura.jpg"
  },
  {
    title: "Bount: Assault on Soul Society",
    range: "Episodes 92-109",
    image: "assets/images/gallery/seireitei-skyline.jpg"
  },
  {
    title: "Arrancar: The Arrival",
    range: "Episodes 110-131",
    image: "assets/images/remote/arc-arrancar.jpg"
  },
  {
    title: "Arrancar: Hueco Mundo Sneak Entry",
    range: "Episodes 132-151",
    image: "assets/images/gallery/hueco-mundo-desert.jpg"
  },
  {
    title: "Arrancar: The Fierce Fight",
    range: "Episodes 152-167",
    image: "assets/images/gallery/las-noches-arrancar-base.jpg"
  },
  {
    title: "New Captain Shusuke Amagai",
    range: "Episodes 168-189",
    image: "assets/images/gallery/seireitei-skyline.jpg"
  },
  {
    title: "Arrancar vs. Shinigami",
    range: "Episodes 190-205",
    image: "assets/images/remote/arc-arrancar.jpg"
  },
  {
    title: "The Past",
    range: "Episodes 206-212",
    image: "assets/images/gallery/First Gotei 13.jpg"
  },
  {
    title: "Arrancar: Decisive Battle of Karakura",
    range: "Episodes 213-229",
    image: "assets/images/remote/arc-karakura.jpg"
  },
  {
    title: "Zanpakuto Unknown Tales",
    range: "Episodes 230-255",
    image: "assets/images/gallery/zanpakuto-close-up.jpg"
  },
  {
    title: "Beast Swords",
    range: "Episodes 256-265",
    image: "assets/images/gallery/zanpakuto.svg"
  },
  {
    title: "Arrancar: Downfall",
    range: "Episodes 266-316",
    image: "assets/images/gallery/las-noches-arrancar-base.jpg"
  },
  {
    title: "Gotei 13 Invading Army",
    range: "Episodes 317-342",
    image: "assets/images/gallery/Gotei 13 captains lineup.jpg"
  },
  {
    title: "The Lost Substitute Shinigami",
    range: "Episodes 343-366",
    image: "assets/images/remote/arc-fullbring.jpg"
  },
  {
    title: "TYBW: The Blood Warfare",
    range: "Episodes 367-379",
    image: "assets/images/gallery/TYBW keyframes.jpg"
  },
  {
    title: "TYBW: The Separation",
    range: "Episodes 380-392",
    image: "assets/images/gallery/palace.jpg"
  },
  {
    title: "TYBW: The Conflict",
    range: "Episodes 393-406",
    image: "assets/images/gallery/palace 2.jpg"
  },
  {
    title: "TYBW: The Calamity",
    range: "Episodes 407+",
    image: "assets/images/gallery/Yhwach.jpg"
  }
];

const storyHighlights = [
  {
    title: "Soul King Palace Siege",
    chapter: "TYBW: Cour 2",
    summary: "Royal Guard battles ignite as the Quincy breach the palace defenses.",
    image: "assets/images/gallery/palace.jpg"
  },
  {
    title: "Quincy Dominion",
    chapter: "TYBW: Cour 1",
    summary: "The Wandenreich seize momentum and the Soul Reapers regroup.",
    image: "assets/images/gallery/TYBW keyframes.jpg"
  },
  {
    title: "Royal Guard Counterstrike",
    chapter: "TYBW: Cour 2",
    summary: "A cascade of Bankai, Vollstandig, and forbidden techniques collide.",
    image: "assets/images/gallery/palace 2.jpg"
  },
  {
    title: "First Gotei 13",
    chapter: "Legends",
    summary: "A glimpse of the original captains who forged Soul Society's legacy.",
    image: "assets/images/gallery/First Gotei 13.jpg"
  }
];

const trailerData = [
  {
    title: "TYBW Trailer: Cour 1",
    note: "Add YouTube embed URL",
    poster: "assets/images/gallery/TYBW keyframes.jpg",
    src: ""
  },
  {
    title: "TYBW Trailer: Cour 2",
    note: "Add YouTube embed URL",
    poster: "assets/images/gallery/palace.jpg",
    src: ""
  }
];

const staffData = [
  {
    name: "Taguchi",
    role: "Series Director",
    initials: "TG",
    image: "assets/images/staff/taguchi.webp",
    clip: ""
  },
  {
    name: "Sagisu",
    role: "Music Composer",
    initials: "SS",
    image: "assets/images/staff/sagisu.jpg",
    clip: ""
  },
  {
    name: "Kudou",
    role: "Character Design",
    initials: "KD",
    image: "assets/images/staff/kudou.jpg",
    clip: ""
  }
];

const castData = [
  {
    character: "Ichigo Kurosaki",
    actor: "Masakazu Morita",
    initials: "MM"
  },
  {
    character: "Rukia Kuchiki",
    actor: "Fumiko Orikasa",
    initials: "FO"
  },
  {
    character: "Orihime Inoue",
    actor: "Yuki Matsuoka",
    initials: "YM"
  },
  {
    character: "Uryu Ishida",
    actor: "Noriaki Sugiyama",
    initials: "NS"
  },
  {
    character: "Byakuya Kuchiki",
    actor: "Ryotaro Okiayu",
    initials: "RO"
  },
  {
    character: "Sosuke Aizen",
    actor: "Sho Hayami",
    initials: "SH"
  }
];

const streamingData = [
  {
    platform: "Hulu",
    label: "Thousand-Year Blood War",
    image: "assets/images/gallery/palace 2.jpg",
    url: "https://www.hulu.com"
  },
  {
    platform: "Crunchyroll",
    label: "Bleach Episodes",
    image: "assets/images/gallery/Hero background.jpg",
    url: "https://www.crunchyroll.com"
  }
];

const buildTrailerSrcDoc = (title, poster, note) => `
<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      body {
        margin: 0;
        font-family: "Space Grotesk", Arial, sans-serif;
        background: #0b0c10;
        color: #f5f1e8;
      }
      .frame {
        position: relative;
        width: 100%;
        height: 100%;
        display: grid;
        place-items: center;
        text-align: center;
      }
      img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        filter: brightness(0.7) contrast(1.1);
      }
      .overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(5, 6, 8, 0.2), rgba(5, 6, 8, 0.75));
      }
      .content {
        position: relative;
        z-index: 1;
        padding: 16px;
      }
      .play {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 54px;
        height: 54px;
        border-radius: 999px;
        border: 1px solid rgba(242, 193, 78, 0.7);
        color: #f2c14e;
        font-size: 12px;
        letter-spacing: 1px;
        font-weight: 600;
        background: rgba(10, 12, 18, 0.7);
        margin-bottom: 10px;
      }
      .note {
        color: rgba(245, 241, 232, 0.7);
        font-size: 12px;
        margin-top: 6px;
      }
    </style>
  </head>
  <body>
    <div class="frame">
      <img src="${poster}" alt="" />
      <div class="overlay"></div>
      <div class="content">
        <div class="play">PLAY</div>
        <div>${title}</div>
        <div class="note">${note}</div>
      </div>
    </div>
  </body>
</html>
`;

const timelineData = [
  {
    era: "Agent of the Shinigami",
    location: "Karakura Town",
    threat: "Hollow attacks",
    focus: "Ichigo becomes a Substitute Soul Reaper and defends the living.",
    key: "Rukia transfer, early Hollow hunts."
  },
  {
    era: "Soul Society: Sneak Entry",
    location: "Seireitei",
    threat: "Rukia execution order",
    focus: "Ichigo and friends infiltrate Soul Society.",
    key: "Gate breach, squad clashes."
  },
  {
    era: "Soul Society: The Rescue",
    location: "Seireitei",
    threat: "Captain battles",
    focus: "The rescue peaks as captains reveal their power.",
    key: "Ichigo vs Byakuya, Aizen revealed."
  },
  {
    era: "The Bount",
    location: "Karakura Town",
    threat: "Immortal enemies",
    focus: "Bounts target the living world.",
    key: "Bount origins, Doll battles."
  },
  {
    era: "Bount Assault on Soul Society",
    location: "Soul Society",
    threat: "Bount invasion",
    focus: "The fight shifts to Seireitei.",
    key: "Seireitei defense, counterattack."
  },
  {
    era: "Arrancar: The Arrival",
    location: "Karakura Town",
    threat: "Arrancar attacks",
    focus: "Aizen's forces arrive and escalate the war.",
    key: "Arrancar debut, Visored hints."
  },
  {
    era: "Arrancar: Hueco Mundo Sneak Entry",
    location: "Hueco Mundo",
    threat: "Rescue mission",
    focus: "Ichigo enters Hueco Mundo to save Orihime.",
    key: "Las Noches infiltration."
  },
  {
    era: "Arrancar: The Fierce Fight",
    location: "Hueco Mundo",
    threat: "Espada battles",
    focus: "Major duels test Ichigo's limits.",
    key: "Espada clashes, Hollow power."
  },
  {
    era: "New Captain Shusuke Amagai",
    location: "Soul Society",
    threat: "Internal conflict",
    focus: "A new captain arrives with hidden motives.",
    key: "Faction tension, Amagai secret."
  },
  {
    era: "Arrancar vs. Shinigami",
    location: "Karakura Town",
    threat: "Espada assault",
    focus: "Captains defend the human world.",
    key: "Captain lineups, counterstrikes."
  },
  {
    era: "The Past",
    location: "Soul Society (past)",
    threat: "Hollowfication",
    focus: "The Visored origin story is revealed.",
    key: "Aizen experiments, exile."
  },
  {
    era: "Arrancar: Decisive Battle of Karakura",
    location: "Fake Karakura Town",
    threat: "Aizen's war",
    focus: "Full-scale battle erupts in the human world.",
    key: "Espada fall, final clashes."
  },
  {
    era: "Zanpakuto Unknown Tales",
    location: "Soul Society",
    threat: "Zanpakuto rebellion",
    focus: "Shinigami face their own blades.",
    key: "Spirit revolt, new bonds."
  },
  {
    era: "Beast Swords",
    location: "Soul Society",
    threat: "Aftershocks",
    focus: "The rebellion's fallout is contained.",
    key: "Cleanup, lingering threats."
  },
  {
    era: "Arrancar: Downfall",
    location: "Hueco Mundo / Karakura",
    threat: "Aizen endgame",
    focus: "Ichigo reaches his final power to end the war.",
    key: "Final Getsuga, Aizen defeated."
  },
  {
    era: "Gotei 13 Invading Army",
    location: "Soul Society",
    threat: "Impostor army",
    focus: "Soul Society is replaced from within.",
    key: "Identity crisis, counterstrike."
  },
  {
    era: "The Lost Substitute Shinigami",
    location: "Karakura Town",
    threat: "Powerlessness",
    focus: "Ichigo seeks new power through Fullbring.",
    key: "Xcution, powers restored."
  },
  {
    era: "TYBW: The Blood Warfare",
    location: "Soul Society",
    threat: "Quincy invasion",
    focus: "The Wandenreich strike and steal Bankai.",
    key: "First invasion, heavy losses."
  },
  {
    era: "TYBW: The Separation",
    location: "Soul Society / Royal Realm",
    threat: "Quincy control",
    focus: "Soul Reapers regroup and train for the counterstrike.",
    key: "Royal Guard ascent."
  },
  {
    era: "TYBW: The Conflict",
    location: "Royal Realm / Soul Society",
    threat: "Final clashes",
    focus: "Battles intensify across realms.",
    key: "Major duels, endgame setup."
  },
  {
    era: "TYBW: The Calamity",
    location: "Royal Realm",
    threat: "Final confrontation",
    focus: "The last cour pushes toward Ichigo's final battle.",
    key: "Legacy outcome, final warfront."
  }
];

const episodeGuide = [
  {
    arc: "Agent of the Shinigami",
    range: "Episodes 1-20",
    focus: "Ichigo receives Soul Reaper powers and defends Karakura Town.",
    highlights: ["Rukia transfers power", "Early Hollow battles"],
    image: "assets/images/episode-posters/agent.png"
  },
  {
    arc: "Soul Society: The Sneak Entry",
    range: "Episodes 21-41",
    focus: "Ichigo and friends infiltrate Seireitei to rescue Rukia.",
    highlights: ["Gate crash", "Captains clash"],
    image: "assets/images/episode-posters/soul-society-sneak-entry.png"
  },
  {
    arc: "Soul Society: The Rescue",
    range: "Episodes 42-63",
    focus: "The rescue peaks as captains reveal true power.",
    highlights: ["Ichigo vs Byakuya", "Aizen revealed"],
    image: "assets/images/episode-posters/soul-society-rescue.png"
  },
  {
    arc: "The Bount",
    range: "Episodes 64-91",
    focus: "A new threat stalks the living world.",
    highlights: ["Bount origins", "Karakura defense"],
    image: "assets/images/episode-posters/bount.png"
  },
  {
    arc: "The Bount: Assault on Soul Society",
    range: "Episodes 92-109",
    focus: "The Bount push into Soul Society.",
    highlights: ["Soul Society siege", "Bount countermeasures"],
    image: "assets/images/episode-posters/bount-assault.png"
  },
  {
    arc: "Arrancar: The Arrival",
    range: "Episodes 110-131",
    focus: "Aizen’s Arrancar arrive and raise the stakes.",
    highlights: ["Arrancar debut", "Visored hints"],
    image: "assets/images/episode-posters/arrancar-arrival.png"
  },
  {
    arc: "Arrancar: Hueco Mundo Sneak Entry",
    range: "Episodes 132-151",
    focus: "Ichigo’s team enters Hueco Mundo to rescue Orihime.",
    highlights: ["Hueco Mundo entry", "Rescue pursuit"]
  },
  {
    arc: "Arrancar: The Fierce Fight",
    range: "Episodes 152-167",
    focus: "Major battles erupt across Hueco Mundo.",
    highlights: ["Espada clashes", "Ichigo pushed to limits"]
  },
  {
    arc: "The New Captain Shusuke Amagai",
    range: "Episodes 168-189",
    focus: "A new captain arrives with hidden motives.",
    highlights: ["Internal tension", "Amagai’s secret"]
  },
  {
    arc: "Arrancar vs. Shinigami",
    range: "Episodes 190-205",
    focus: "Arrancar return for direct battles in the living world.",
    highlights: ["Espada assaults", "Captain responses"]
  },
  {
    arc: "The Past",
    range: "Episodes 206-212",
    focus: "The Visored origin story and past revelations.",
    highlights: ["Hollowfied captains", "Aizen’s experiments"]
  },
  {
    arc: "Arrancar: Decisive Battle of Karakura",
    range: "Episodes 213-229",
    focus: "The war reaches its peak in the human world.",
    highlights: ["Espada fall", "Final confrontations"]
  },
  {
    arc: "Zanpakuto Unknown Tales",
    range: "Episodes 230-255",
    focus: "Zanpakuto spirits rebel and test their masters.",
    highlights: ["Spirit rebellion", "Blade bonds tested"]
  },
  {
    arc: "Beast Swords",
    range: "Episodes 256-265",
    focus: "Aftershocks of the Zanpakuto rebellion arc.",
    highlights: ["Residual threats", "Soul Society recovery"]
  },
  {
    arc: "Arrancar: Downfall",
    range: "Episodes 266-316",
    focus: "Aizen’s forces collapse as Ichigo’s final power awakens.",
    highlights: ["Aizen showdown", "Final Getsuga"]
  },
  {
    arc: "Gotei 13 Invading Army",
    range: "Episodes 317-342",
    focus: "An impostor army destabilizes Soul Society.",
    highlights: ["Captain replacements", "Counterstrike"]
  },
  {
    arc: "The Lost Substitute Shinigami",
    range: "Episodes 343-366",
    focus: "Ichigo loses his powers and faces the Fullbring crisis.",
    highlights: ["Xcution revealed", "Power restored"]
  },
  {
    arc: "TYBW: The Blood Warfare",
    range: "Episodes 367-379",
    focus: "The Wandenreich invade and steal Bankai.",
    highlights: ["Quincy invasion", "Bankai theft"]
  },
  {
    arc: "TYBW: The Separation",
    range: "Episodes 380-392",
    focus: "Soul Reapers regroup as Quincy forces tighten control.",
    highlights: ["Royal Guard ascent", "Soul Society regroup"]
  },
  {
    arc: "TYBW: The Conflict",
    range: "Episodes 393-406",
    focus: "Battles escalate across realms as the endgame nears.",
    highlights: ["Major clashes", "Turning points"]
  },
  {
    arc: "TYBW: The Calamity",
    range: "Episodes 407+",
    focus: "The final cour builds toward Ichigo’s last battle.",
    highlights: ["Final warfront", "Legacy conclusion"]
  }
];

const ostData = [
  { title: "Number One", mood: "Heroic drive", length: "3:18" },
  { title: "On the Precipice of Defeat", mood: "Tension build", length: "3:05" },
  { title: "Treachery", mood: "Cold intrigue", length: "3:12" },
  { title: "Cometh the Hour", mood: "Battle surge", length: "3:44" },
  { title: "Never Meant to Belong", mood: "Emotional core", length: "3:30" },
  { title: "Clavar La Espada", mood: "Arrancar intensity", length: "3:46" }
];

const glossaryData = [
  { term: "Zanpakuto", definition: "Soul-cutting sword bonded to a Shinigami spirit.", tag: "Weapon" },
  { term: "Shikai", definition: "The first release state that unlocks a Zanpakuto's power.", tag: "Form" },
  { term: "Bankai", definition: "The final release that reveals a Shinigami's true blade.", tag: "Form" },
  { term: "Hollow", definition: "A corrupted spirit consumed by hunger and regret.", tag: "Entity" },
  { term: "Arrancar", definition: "Hollows who gained Soul Reaper-like powers and forms.", tag: "Faction" },
  { term: "Visored", definition: "Soul Reapers who harness Hollow power with masks.", tag: "Faction" },
  { term: "Quincy", definition: "Spiritual archers who erase Hollows using Reishi.", tag: "Faction" },
  { term: "Reishi", definition: "Spirit particles that form the worlds and powers.", tag: "Energy" },
  { term: "Kido", definition: "Spiritual arts used for offense, defense, and binding.", tag: "Technique" },
  { term: "Gotei 13", definition: "The thirteen squads that defend Soul Society.", tag: "Organization" },
  { term: "Fullbring", definition: "A human ability to draw power from a bonded object.", tag: "Power" },
  { term: "Dangai", definition: "A time-distorted dimension connecting worlds.", tag: "Realm" }
];

const mapNodes = [
  {
    id: "living",
    name: "Living World",
    tag: "Karakura Town",
    detail: "The human world where Ichigo protects spirits and friends.",
    image: "assets/images/remote/arc-karakura.jpg",
    x: 12,
    y: 62
  },
  {
    id: "soul",
    name: "Soul Society",
    tag: "Seireitei",
    detail: "The spiritual capital guarded by the Gotei 13 captains.",
    image: "assets/images/remote/arc-society.jpg",
    x: 45,
    y: 28
  },
  {
    id: "hueco",
    name: "Hueco Mundo",
    tag: "Las Noches",
    detail: "A white desert ruled by Arrancar and the Espada.",
    image: "assets/images/remote/arc-arrancar.jpg",
    x: 78,
    y: 64
  },
  {
    id: "royal",
    name: "Royal Realm",
    tag: "Soul King Palace",
    detail: "A hidden realm that preserves the balance of the worlds.",
    image: "assets/images/remote/arc-bloodwar.jpg",
    x: 58,
    y: 8
  }
];

const trackerArcs = [
  { id: "agent", label: "Agent of the Shinigami", total: 20, range: "Episodes 1-20" },
  { id: "soul-entry", label: "Soul Society: Sneak Entry", total: 21, range: "Episodes 21-41" },
  { id: "soul-rescue", label: "Soul Society: The Rescue", total: 22, range: "Episodes 42-63" },
  { id: "bount", label: "The Bount", total: 28, range: "Episodes 64-91" },
  { id: "bount-assault", label: "Bount: Assault on Soul Society", total: 18, range: "Episodes 92-109" },
  { id: "arrancar-arrival", label: "Arrancar: The Arrival", total: 22, range: "Episodes 110-131" },
  { id: "hueco-sneak", label: "Arrancar: Hueco Mundo Sneak Entry", total: 20, range: "Episodes 132-151" },
  { id: "fierce-fight", label: "Arrancar: The Fierce Fight", total: 16, range: "Episodes 152-167" },
  { id: "amagai", label: "New Captain Shusuke Amagai", total: 22, range: "Episodes 168-189" },
  { id: "arrancar-vs", label: "Arrancar vs. Shinigami", total: 16, range: "Episodes 190-205" },
  { id: "the-past", label: "The Past", total: 7, range: "Episodes 206-212" },
  { id: "karakura-decisive", label: "Arrancar: Decisive Battle of Karakura", total: 17, range: "Episodes 213-229" },
  { id: "zanpakuto", label: "Zanpakuto Unknown Tales", total: 26, range: "Episodes 230-255" },
  { id: "beast-swords", label: "Beast Swords", total: 10, range: "Episodes 256-265" },
  { id: "arrancar-downfall", label: "Arrancar: Downfall", total: 51, range: "Episodes 266-316" },
  { id: "invading-army", label: "Gotei 13 Invading Army", total: 26, range: "Episodes 317-342" },
  { id: "lost-sub", label: "The Lost Substitute Shinigami", total: 24, range: "Episodes 343-366" },
  { id: "tybw-blood", label: "TYBW: The Blood Warfare", total: 13, range: "Episodes 367-379" },
  { id: "tybw-separation", label: "TYBW: The Separation", total: 13, range: "Episodes 380-392" },
  { id: "tybw-conflict", label: "TYBW: The Conflict", total: 14, range: "Episodes 393-406" },
  { id: "tybw-calamity", label: "TYBW: The Calamity", total: 0, range: "Episodes 407+" }
];

const quizData = [
  {
    question: "What triggers Ichigo's initial Soul Reaper powers?",
    options: ["A Quincy ritual", "Rukia's transfer of power", "Aizen's experiment", "Urahara's Bankai"],
    answer: 1
  },
  {
    question: "Which release is the final evolution of a Zanpakuto?",
    options: ["Shikai", "Bankai", "Resurreccion", "Vollstandig"],
    answer: 1
  },
  {
    question: "What is the name of the Arrancar fortress?",
    options: ["Seireitei", "Las Noches", "Silbern", "Dangai"],
    answer: 1
  },
  {
    question: "The Gotei 13 are best described as:",
    options: ["Quincy hunters", "Soul Society squads", "Hollow tribes", "Human Fullbringers"],
    answer: 1
  },
  {
    question: "Which power is linked to humans who use objects as catalysts?",
    options: ["Kido", "Fullbring", "Shunpo", "Hierro"],
    answer: 1
  },
  {
    question: "What do Quincy use to form their weapons?",
    options: ["Reishi", "Hollows", "Zanpakuto spirits", "Gigai"],
    answer: 0
  },
  {
    question: "Which arc centers on Ichigo losing his powers?",
    options: ["Arrancar War", "Fullbring", "Soul Society", "Blood War"],
    answer: 1
  },
  {
    question: "The Thousand-Year Blood War features which threat?",
    options: ["Espada invasion", "Quincy return", "Visored uprising", "Bount revival"],
    answer: 1
  }
];

const characterDetails = {
  "Ichigo Kurosaki": {
    faction: "Soul Reaper",
    arc: "Substitute Era",
    summary: "Ichigo gains Soul Reaper powers from Rukia, fights Hollows and Arrancar, defeats Aizen, loses his powers, regains them, and uncovers his Quincy and Hollow heritage in the Blood War.",
    abilities: ["Zangetsu (Shikai and Bankai)", "Getsuga Tensho", "Hollow mask", "Final Getsuga", "True Zanpakuto"]
  },
  "Rukia Kuchiki": {
    faction: "Soul Reaper",
    arc: "Soul Society",
    summary: "Rukia introduces Ichigo to the spirit world, becomes the center of the Soul Society rescue, and later rises as a captain with her own Bankai.",
    abilities: ["Sode no Shirayuki", "Bankai: Hakka no Togame", "Kido mastery"]
  },
  "Byakuya Kuchiki": {
    faction: "Soul Reaper",
    arc: "Soul Society",
    summary: "Byakuya is a noble captain who upholds the law, later fights alongside Ichigo, and endures devastating battles in the Blood War.",
    abilities: ["Senbonzakura", "Bankai: Senbonzakura Kageyoshi", "Shunpo mastery"]
  },
  "Uryu Ishida": {
    faction: "Quincy",
    arc: "Substitute Era",
    summary: "Uryu is a Quincy prodigy and Ichigo's rival-turned-ally, later joining the Wandenreich as a Sternritter while pursuing his own plan.",
    abilities: ["Spirit Bow", "Heilig Pfeil", "The Antithesis"]
  },
  "Orihime Inoue": {
    faction: "Human",
    arc: "Arrancar War",
    summary: "Orihime is a gentle healer who is taken to Hueco Mundo and finds her resolve, supporting Ichigo through the final war.",
    abilities: ["Shun Shun Rikka", "Rejection shield", "Healing barriers"]
  },
  "Renji Abarai": {
    faction: "Soul Reaper",
    arc: "Soul Society",
    summary: "Renji starts as a rival, becomes a loyal ally, and unlocks his true Bankai in the Blood War.",
    abilities: ["Zabimaru", "Bankai: Hihio Zabimaru", "True Bankai"]
  },
  "Toshiro Hitsugaya": {
    faction: "Soul Reaper",
    arc: "Arrancar War",
    summary: "A prodigy captain who battles the Espada and Quincy, revealing the full maturity of his Bankai in the Blood War.",
    abilities: ["Hyorinmaru", "Bankai: Daiguren Hyorinmaru", "Ice dragons"]
  },
  "Yoruichi Shihoin": {
    faction: "Soul Reaper",
    arc: "Soul Society",
    summary: "A former captain who mentors Ichigo, masters Shunko, and returns to fight in critical arcs.",
    abilities: ["Shunko", "Flash step", "Hand-to-hand mastery"]
  }
};

function useCharacters() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("api/characters.php")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load characters (${res.status}).`);
        }
        return res.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error("Invalid character payload.");
        }
        setCharacters(data);
        setLoading(false);
      })
      .catch(() => {
        setCharacters([
          { name: "Ichigo Kurosaki", role: "Substitute Soul Reaper", power: "Getsuga Tensho" },
          { name: "Rukia Kuchiki", role: "Soul Reaper", power: "Sode no Shirayuki" },
          { name: "Byakuya Kuchiki", role: "Captain", power: "Senbonzakura" },
          { name: "Uryu Ishida", role: "Quincy", power: "Heilig Pfeil" },
          { name: "Orihime Inoue", role: "Healer", power: "Shun Shun Rikka" },
          { name: "Toshiro Hitsugaya", role: "Captain", power: "Hyorinmaru" }
        ]);
        setLoading(false);
      });
  }, []);

  return { characters, loading };
}

function getFactionFromRole(role) {
  const value = role.toLowerCase();
  if (value.includes("quincy")) return "Quincy";
  if (value.includes("captain") || value.includes("lieutenant") || value.includes("soul reaper")) {
    return "Soul Reaper";
  }
  if (value.includes("fullbring")) return "Human";
  if (value.includes("healer")) return "Human";
  return "Unknown";
}

function App() {
  const { characters, loading } = useCharacters();
  const [activeEraIndex, setActiveEraIndex] = useState(0);
  const [activeTrack, setActiveTrack] = useState(ostData[0]?.title ?? null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [factionFilter, setFactionFilter] = useState("All");
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [chapterAnchor, setChapterAnchor] = useState(null);
  const [codexQuery, setCodexQuery] = useState("");
  const [activeNodeId, setActiveNodeId] = useState(mapNodes[0].id);
  const [trackerProgress, setTrackerProgress] = useState({});
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState([]);
  const [quizComplete, setQuizComplete] = useState(false);
  const [bestScore, setBestScore] = useState(0);
  const [copyStatus, setCopyStatus] = useState("");
  const chapterCount = chapterOrder.length;
  const audioRef = useRef(null);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const resolveBassCue = () => {
    if (!audioRef.current) {
      audioRef.current = document.getElementById("bass-cue-audio");
    }
    const audio = audioRef.current;
    if (!audio) return null;
    if (!audio.src) {
      const src = audio.dataset?.src;
      if (src) {
        audio.src = src;
        audio.load();
      }
    }
    if (!audio.getAttribute("src")) return null;
    return audio;
  };
  // Focus section removed.
  const [quotePage, setQuotePage] = useState(1);
  const activeEra = timelineData[activeEraIndex];
  const activeGallery = galleryItems[galleryIndex] ?? galleryItems[0];
  const featuredGallery = galleryData.slice(0, 3);
  const activeNode = mapNodes.find((node) => node.id === activeNodeId) ?? mapNodes[0];
  const quotesPerPage = 3;
  const totalQuotePages = Math.max(1, Math.ceil(quoteData.length / quotesPerPage));
  const safeQuotePage = Math.min(Math.max(quotePage, 1), totalQuotePages);
  const pagedQuotes = quoteData.slice((safeQuotePage - 1) * quotesPerPage, safeQuotePage * quotesPerPage);
  const showNextEra = () => setActiveEraIndex((index) => (index + 1) % timelineData.length);
  const showPrevEra = () => setActiveEraIndex((index) => (index - 1 + timelineData.length) % timelineData.length);
  const showNextGallery = () => setGalleryIndex((index) => (index + 1) % galleryItems.length);
  const showPrevGallery = () => setGalleryIndex((index) => (index - 1 + galleryItems.length) % galleryItems.length);
  const openLightbox = (index) => {
    setGalleryIndex(index);
    setLightboxOpen(true);
  };
  const openChapter = (chapterId, sectionId = null) => {
    const index = chapterIndexMap[chapterId];
    if (typeof index !== "number") return;
    setActiveChapter(index);
    setChapterAnchor(sectionId);
  };
  const goPrevChapter = () => {
    setActiveChapter((prev) => (prev - 1 + chapterCount) % chapterCount);
  };
  const goNextChapter = () => {
    setActiveChapter((prev) => (prev + 1) % chapterCount);
  };
  const jumpToChapterSection = (sectionId) => {
    const panel = document.querySelector(".chapter-panel.is-active");
    const target = panel?.querySelector(`#${sectionId}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  const enableAudio = async () => {
    const audio = resolveBassCue();
    if (!audio) return;
    try {
      audio.currentTime = 0;
      const playAttempt = audio.play();
      if (playAttempt?.then) {
        await playAttempt;
      }
      audio.pause();
      audio.currentTime = 0;
      setAudioEnabled(true);
    } catch {
      setAudioEnabled(false);
    }
  };
  const playRumble = () => {
    if (!audioEnabled) return;
    const audio = resolveBassCue();
    if (!audio) return;
    audio.currentTime = 0;
    const playAttempt = audio.play();
    if (playAttempt?.catch) {
      playAttempt.catch(() => {});
    }
  };

  useEffect(() => {
    const storedTracker = localStorage.getItem("bleach.tracker");
    if (storedTracker) {
      try {
        setTrackerProgress(JSON.parse(storedTracker));
      } catch {
        setTrackerProgress({});
      }
    }
    const storedBest = localStorage.getItem("bleach.quizBest");
    if (storedBest) {
      const parsed = Number.parseInt(storedBest, 10);
      setBestScore(Number.isNaN(parsed) ? 0 : parsed);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("bleach.tracker", JSON.stringify(trackerProgress));
  }, [trackerProgress]);

  useEffect(() => {
    if (quotePage !== safeQuotePage) {
      setQuotePage(safeQuotePage);
    }
  }, [quotePage, safeQuotePage]);

  const quizScore = useMemo(() => {
    return quizData.reduce((sum, question, index) => {
      return sum + (quizAnswers[index] === question.answer ? 1 : 0);
    }, 0);
  }, [quizAnswers]);

  useEffect(() => {
    if (!quizComplete) return;
    if (quizScore > bestScore) {
      setBestScore(quizScore);
      localStorage.setItem("bleach.quizBest", String(quizScore));
    }
  }, [quizComplete, quizScore, bestScore]);

  useEffect(() => {
    const overlayOpen = lightboxOpen || selectedCharacter;
    if (!overlayOpen) {
      document.body.style.overflow = "";
      return undefined;
    }
    document.body.style.overflow = "hidden";
    const handleKey = (event) => {
      if (event.key === "Escape") {
        setLightboxOpen(false);
        setSelectedCharacter(null);
      }
      if (!lightboxOpen) return;
      if (event.key === "ArrowRight") {
        showNextGallery();
      }
      if (event.key === "ArrowLeft") {
        showPrevGallery();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [lightboxOpen, selectedCharacter]);

  useEffect(() => {
    if (!chapterAnchor) return;
    requestAnimationFrame(() => {
      jumpToChapterSection(chapterAnchor);
      setChapterAnchor(null);
    });
  }, [activeChapter, chapterAnchor]);

  useEffect(() => {
    const handleAnchorClick = (event) => {
      const link = event.target?.closest?.('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const sectionId = href.replace("#", "");
      if (sectionId === "tybw" || sectionId === "hub") return;
      const chapterId = chapterSectionMap[sectionId];
      if (!chapterId) return;
      event.preventDefault();
      openChapter(chapterId, sectionId);
      document.getElementById("hub")?.scrollIntoView({ behavior: "smooth", block: "start" });
      document.body.classList.remove("sidebar-open");
      document.getElementById("settings-panel")?.classList.remove("open");
      document.getElementById("overflow-menu")?.classList.remove("open");
    };

    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, [activeChapter]);

  useEffect(() => {
    const body = document.body;
    const menuToggle = document.querySelector("[data-menu-toggle]");
    const sidebar = document.getElementById("sidebar");
    const sidebarClose = document.querySelector("[data-sidebar-close]");
    const sidebarBackdrop = document.querySelector(".sidebar-backdrop");
    const settingsToggle = document.querySelector("[data-settings-toggle]");
    const settingsPanel = document.getElementById("settings-panel");
    const cyberToggle = document.getElementById("toggle-cyberpunk");
    const settingsClose = document.querySelector("[data-settings-close]");
    const overflowToggle = document.querySelector("[data-overflow-toggle]");
    const overflowMenu = document.getElementById("overflow-menu");
    const jpToggle = document.getElementById("toggle-jp");
    const contrastToggle = document.getElementById("toggle-contrast");
    const motionToggle = document.getElementById("toggle-motion");
    const bgmToggle = document.getElementById("toggle-bgm");
    const bgmAudio = document.getElementById("bgm-audio");
    const audioStatus = document.getElementById("audio-status");
    const bassVolume = document.getElementById("bass-volume");
    const bassCueAudio = document.getElementById("bass-cue-audio");

    if (!menuToggle || !sidebar || !sidebarBackdrop || !settingsToggle || !settingsPanel || !overflowToggle || !overflowMenu) {
      return undefined;
    }

    const setExpanded = (button, value) => {
      if (!button) return;
      button.setAttribute("aria-expanded", value ? "true" : "false");
    };

    const closeSidebar = () => {
      body.classList.remove("sidebar-open");
      setExpanded(menuToggle, false);
    };

    const toggleSidebar = () => {
      const isOpen = body.classList.toggle("sidebar-open");
      setExpanded(menuToggle, isOpen);
    };

    const closePanel = (panel, button) => {
      panel.classList.remove("open");
      setExpanded(button, false);
    };

    const openPanel = (panel, button) => {
      panel.classList.add("open");
      setExpanded(button, true);
    };

    const togglePanel = (panel, button) => {
      if (panel.classList.contains("open")) {
        closePanel(panel, button);
      } else {
        openPanel(panel, button);
      }
    };

    let bgmNeedsGesture = false;

    if (bgmAudio) {
      bgmAudio.volume = 0.2;
      bgmAudio.loop = true;
    }

    if (bassCueAudio) {
      audioRef.current = bassCueAudio;
    }

    const setBassVolume = (value) => {
      if (!bassCueAudio) return;
      const normalized = Math.min(Math.max(value / 100, 0), 1);
      bassCueAudio.volume = normalized;
      localStorage.setItem("bleach.pref.bassVolume", String(value));
    };

    const playBgm = () => {
      if (!bgmAudio) return;
      const playAttempt = bgmAudio.play();
      if (playAttempt?.catch) {
        playAttempt.catch(() => {
          bgmNeedsGesture = true;
        });
      }
    };

    const applyPrefs = (options = {}) => {
      const { allowPlay = true } = options;
      if (cyberToggle) {
        const cyberValue = cyberToggle.checked;
        body.classList.toggle("cyberpunk", cyberValue);
        localStorage.setItem("bleach.pref.cyberpunk", cyberValue ? "true" : "false");
      }
      if (jpToggle) {
        const jpValue = jpToggle.checked;
        body.classList.toggle("jp-muted", !jpValue);
        localStorage.setItem("bleach.pref.jp", jpValue ? "true" : "false");
      }
      if (contrastToggle) {
        const contrastValue = contrastToggle.checked;
        body.classList.toggle("high-contrast", contrastValue);
        localStorage.setItem("bleach.pref.contrast", contrastValue ? "true" : "false");
      }
      if (motionToggle) {
        const motionValue = motionToggle.checked;
        body.classList.toggle("reduce-motion", motionValue);
        localStorage.setItem("bleach.pref.motion", motionValue ? "true" : "false");
      }
      if (bgmToggle && bgmAudio) {
        const bgmValue = bgmToggle.checked;
        localStorage.setItem("bleach.pref.bgm", bgmValue ? "true" : "false");
        if (audioStatus) audioStatus.classList.toggle("active", bgmValue);
        if (bgmValue) {
          if (allowPlay) {
            playBgm();
          } else {
            bgmNeedsGesture = true;
          }
        } else {
          bgmAudio.pause();
          bgmNeedsGesture = false;
        }
      }

      if (bassVolume) {
        const value = Number.parseInt(bassVolume.value, 10);
        if (!Number.isNaN(value)) {
          setBassVolume(value);
        }
      }
    };

    const restorePrefs = () => {
      if (cyberToggle) {
        const stored = localStorage.getItem("bleach.pref.cyberpunk");
        cyberToggle.checked = stored === null ? true : stored === "true";
      }
      if (jpToggle) {
        const stored = localStorage.getItem("bleach.pref.jp");
        jpToggle.checked = stored !== "false";
      }
      if (contrastToggle) {
        contrastToggle.checked = localStorage.getItem("bleach.pref.contrast") === "true";
      }
      if (motionToggle) {
        motionToggle.checked = localStorage.getItem("bleach.pref.motion") === "true";
      }
      if (bgmToggle) {
        const stored = localStorage.getItem("bleach.pref.bgm");
        bgmToggle.checked = stored === null ? bgmToggle.checked : stored === "true";
      }
      if (bassVolume) {
        const stored = localStorage.getItem("bleach.pref.bassVolume");
        if (stored !== null) {
          bassVolume.value = stored;
        }
      }
      applyPrefs();
    };

    const onOverflowAction = (event) => {
      const action = event.target?.dataset?.overflowAction;
      if (!action) return;
      if (action === "share") {
        const text = window.location.href;
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(text);
        } else {
          const textarea = document.createElement("textarea");
          textarea.value = text;
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand("copy");
          textarea.remove();
        }
      }
      if (action === "settings") {
        openPanel(settingsPanel, settingsToggle);
        closePanel(overflowMenu, overflowToggle);
      }
      if (action === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      closePanel(overflowMenu, overflowToggle);
    };

    const onDocumentClick = (event) => {
      if (!settingsPanel.contains(event.target) && !settingsToggle.contains(event.target)) {
        closePanel(settingsPanel, settingsToggle);
      }
      if (!overflowMenu.contains(event.target) && !overflowToggle.contains(event.target)) {
        closePanel(overflowMenu, overflowToggle);
      }
    };

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        closeSidebar();
        closePanel(settingsPanel, settingsToggle);
        closePanel(overflowMenu, overflowToggle);
      }
    };

    const onSidebarClick = (event) => {
      if (event.target.tagName === "A") {
        closeSidebar();
      }
    };

    const onSettingsToggle = () => togglePanel(settingsPanel, settingsToggle);
    const onSettingsClose = () => closePanel(settingsPanel, settingsToggle);
    const onOverflowToggle = () => togglePanel(overflowMenu, overflowToggle);

    restorePrefs();
    menuToggle.addEventListener("click", toggleSidebar);
    sidebarBackdrop.addEventListener("click", closeSidebar);
    if (sidebarClose) sidebarClose.addEventListener("click", closeSidebar);
    sidebar.addEventListener("click", onSidebarClick);

    settingsToggle.addEventListener("click", onSettingsToggle);
    if (settingsClose) settingsClose.addEventListener("click", onSettingsClose);
    overflowToggle.addEventListener("click", onOverflowToggle);
    overflowMenu.addEventListener("click", onOverflowAction);

    if (cyberToggle) cyberToggle.addEventListener("change", applyPrefs);
    if (jpToggle) jpToggle.addEventListener("change", applyPrefs);
    if (contrastToggle) contrastToggle.addEventListener("change", applyPrefs);
    if (motionToggle) motionToggle.addEventListener("change", applyPrefs);
    if (bgmToggle) bgmToggle.addEventListener("change", applyPrefs);
    if (bassVolume) bassVolume.addEventListener("input", applyPrefs);
    const onBgmUnlock = () => {
      if (!bgmToggle || !bgmAudio || !bgmToggle.checked || !bgmNeedsGesture) return;
      bgmNeedsGesture = false;
      playBgm();
    };
    document.addEventListener("pointerdown", onBgmUnlock);
    document.addEventListener("keydown", onBgmUnlock);

    document.addEventListener("click", onDocumentClick);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      menuToggle.removeEventListener("click", toggleSidebar);
      sidebarBackdrop.removeEventListener("click", closeSidebar);
      if (sidebarClose) sidebarClose.removeEventListener("click", closeSidebar);
      sidebar.removeEventListener("click", onSidebarClick);
      settingsToggle.removeEventListener("click", onSettingsToggle);
      if (settingsClose) settingsClose.removeEventListener("click", onSettingsClose);
      overflowToggle.removeEventListener("click", onOverflowToggle);
      overflowMenu.removeEventListener("click", onOverflowAction);
      if (cyberToggle) cyberToggle.removeEventListener("change", applyPrefs);
      if (jpToggle) jpToggle.removeEventListener("change", applyPrefs);
      if (contrastToggle) contrastToggle.removeEventListener("change", applyPrefs);
      if (motionToggle) motionToggle.removeEventListener("change", applyPrefs);
      if (bgmToggle) bgmToggle.removeEventListener("change", applyPrefs);
      if (bassVolume) bassVolume.removeEventListener("input", applyPrefs);
      document.removeEventListener("pointerdown", onBgmUnlock);
      document.removeEventListener("keydown", onBgmUnlock);
      document.removeEventListener("click", onDocumentClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    const activePanel = document.querySelector(".chapter-panel.is-active");
    const panels = activePanel ? activePanel.querySelectorAll(".doc-panel") : [];
    const scrollRoot = activePanel?.querySelector(".chapter-body") ?? null;
    if (panels.length === 0) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-active");
            if (entry.target.dataset.rumble === "true" && entry.target.dataset.rumbled !== "true") {
              playRumble();
              entry.target.dataset.rumbled = "true";
            }
          } else {
            entry.target.classList.remove("is-active");
          }
        });
      },
      { root: scrollRoot, threshold: 0.4 }
    );
    panels.forEach((panel) => observer.observe(panel));
    return () => observer.disconnect();
  }, [audioEnabled, activeChapter]);

  useEffect(() => {
    const navContainer = document.querySelector(".nav-links");
    const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^=\"#\"]"));
    const activePanel = document.querySelector(".chapter-panel.is-active");
    const scrollContainer = activePanel?.querySelector(".chapter-body");
    if (navLinks.length === 0) return undefined;
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter((section) => section instanceof HTMLElement)
      .filter((section) => {
        const panel = section.closest(".chapter-panel");
        return !panel || panel.classList.contains("is-active");
      });
    if (sections.length === 0) return undefined;
    let activeId = null;

    const setActive = (id) => {
      if (!id || id === activeId) return;
      activeId = id;
      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        if (href === `#${id}`) {
          link.classList.add("is-active");
        } else {
          link.classList.remove("is-active");
        }
      });
      if (navContainer) navContainer.classList.add("has-active");
    };

    const updateFromScroll = () => {
      let bestSection = sections[0];
      let bestDistance = Number.POSITIVE_INFINITY;
      const targetY = window.innerHeight * 0.25;
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const distance = Math.abs(rect.top - targetY);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestSection = section;
        }
      });
      setActive(bestSection?.id);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        let bestEntry = null;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!bestEntry || entry.intersectionRatio > bestEntry.intersectionRatio) {
              bestEntry = entry;
            }
          }
        });
        if (bestEntry?.target?.id) {
          setActive(bestEntry.target.id);
        }
      },
      { rootMargin: "-15% 0px -55% 0px", threshold: [0.2, 0.4, 0.6, 0.8] }
    );

    sections.forEach((section) => observer.observe(section));
    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    if (scrollContainer) scrollContainer.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateFromScroll);
      if (scrollContainer) scrollContainer.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, [activeChapter]);

  useEffect(() => {
    const activePanel = document.querySelector(".chapter-panel.is-active");
    const counters = activePanel ? activePanel.querySelectorAll("[data-count]") : [];
    const scrollRoot = activePanel?.querySelector(".chapter-body") ?? null;
    if (counters.length === 0) return undefined;
    const animateCount = (element) => {
      if (element.dataset.counted === "true") return;
      element.dataset.counted = "true";
      const target = Number.parseFloat(element.dataset.count ?? "0");
      const suffix = element.dataset.suffix ?? "";
      const prefix = element.dataset.prefix ?? "";
      const duration = 1200;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = progress * (2 - progress);
        const value = Math.floor(target * eased);
        element.textContent = `${prefix}${value}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          element.textContent = `${prefix}${target}${suffix}`;
        }
      };
      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
          }
        });
      },
      { root: scrollRoot, threshold: 0.6 }
    );

    counters.forEach((counter) => observer.observe(counter));
    return () => observer.disconnect();
  }, [activeChapter]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return undefined;
    const cursor = document.querySelector(".blood-cursor");
    if (!cursor) return undefined;
    let timeoutId = null;

    const handleMove = (event) => {
      const x = event.clientX;
      const y = event.clientY;
      cursor.style.transform = `translate(${x}px, ${y}px)`;
      cursor.classList.add("active");
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        cursor.classList.remove("active");
      }, 140);
    };

    window.addEventListener("pointermove", handleMove);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return undefined;
    const canvas = document.querySelector(".particle-canvas");
    if (!canvas) return undefined;
    const context = canvas.getContext("2d");
    if (!context) return undefined;

    let width = 0;
    let height = 0;
    let rafId = null;
    const particles = Array.from({ length: 70 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 0.6 + Math.random() * 1.8,
      speed: 0.2 + Math.random() * 0.6,
      drift: (Math.random() - 0.5) * 0.4
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const ratio = window.devicePixelRatio || 1;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const animate = () => {
      context.clearRect(0, 0, width, height);
      context.fillStyle = "rgba(204, 0, 0, 0.55)";
      particles.forEach((particle) => {
        particle.y += particle.speed / height;
        particle.x += particle.drift / width;
        if (particle.y > 1) {
          particle.y = -0.1;
          particle.x = Math.random();
        }
        if (particle.x < -0.1) particle.x = 1.1;
        if (particle.x > 1.1) particle.x = -0.1;
        const px = particle.x * width;
        const py = particle.y * height;
        context.beginPath();
        context.arc(px, py, particle.size, 0, Math.PI * 2);
        context.fill();
      });
      rafId = requestAnimationFrame(animate);
    };

    resize();
    animate();
    window.addEventListener("resize", resize);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [activeChapter]);

  useEffect(() => {
    const stage = document.querySelector(".carousel-stage");
    if (!stage) return undefined;
    let startX = 0;
    let startY = 0;

    const onTouchStart = (event) => {
      if (!event.touches[0]) return;
      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
    };

    const onTouchEnd = (event) => {
      const touch = event.changedTouches[0];
      if (!touch) return;
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;
      if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy)) return;
      if (dx < 0) {
        goNextChapter();
      } else {
        goPrevChapter();
      }
    };

    stage.addEventListener("touchstart", onTouchStart, { passive: true });
    stage.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      stage.removeEventListener("touchstart", onTouchStart);
      stage.removeEventListener("touchend", onTouchEnd);
    };
  }, [activeChapter, chapterCount]);



  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return undefined;
    const hero = document.querySelector(".hero");
    const layers = Array.from(document.querySelectorAll("[data-parallax]"));
    if (!hero || layers.length === 0) return undefined;
    let rafId = null;

    const update = () => {
      const rect = hero.getBoundingClientRect();
      const progress = Math.min(Math.max(-rect.top, 0), rect.height);
      layers.forEach((layer) => {
        const speed = Number.parseFloat(layer.dataset.speed ?? "0.1");
        layer.style.setProperty("--parallax-shift", `${progress * speed}px`);
      });
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        update();
        rafId = null;
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const enrichedCharacters = useMemo(() => {
    return characters.map((character) => {
      const details = characterDetails[character.name] ?? {};
      const faction = details.faction ?? getFactionFromRole(character.role);
      return {
        ...character,
        ...details,
        faction,
        summary: details.summary ?? "A key figure in Ichigo's journey."
      };
    });
  }, [characters]);

  const roleOptions = useMemo(() => {
    return ["All", ...new Set(enrichedCharacters.map((character) => character.role))];
  }, [enrichedCharacters]);

  const factionOptions = useMemo(() => {
    return ["All", ...new Set(enrichedCharacters.map((character) => character.faction))];
  }, [enrichedCharacters]);

  const filteredCharacters = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return enrichedCharacters.filter((character) => {
      const matchesRole = roleFilter === "All" || character.role === roleFilter;
      const matchesFaction = factionFilter === "All" || character.faction === factionFilter;
      const haystack = `${character.name} ${character.role} ${character.power} ${character.summary}`.toLowerCase();
      const matchesSearch = term === "" || haystack.includes(term);
      return matchesRole && matchesFaction && matchesSearch;
    });
  }, [enrichedCharacters, roleFilter, factionFilter, searchTerm]);

  const trackerStats = useMemo(() => {
    const total = trackerArcs.reduce((sum, arc) => sum + (arc.total > 0 ? arc.total : 0), 0);
    const watched = trackerArcs.reduce((sum, arc) => {
      if (arc.total <= 0) return sum;
      const value = trackerProgress[arc.id] ?? 0;
      return sum + Math.min(value, arc.total);
    }, 0);
    return { total, watched };
  }, [trackerProgress]);

  const updateTracker = (id, nextValue) => {
    setTrackerProgress((prev) => {
      const arc = trackerArcs.find((item) => item.id === id);
      if (!arc) return prev;
      if (arc.total <= 0) return prev;
      const clamped = Math.max(0, Math.min(nextValue, arc.total));
      return { ...prev, [id]: clamped };
    });
  };

  const resetTracker = () => {
    setTrackerProgress({});
  };

  const filteredGlossary = useMemo(() => {
    const term = codexQuery.trim().toLowerCase();
    if (term === "") return glossaryData;
    return glossaryData.filter((entry) => {
      return `${entry.term} ${entry.definition} ${entry.tag}`.toLowerCase().includes(term);
    });
  }, [codexQuery]);

  const quizRank = useMemo(() => {
    const ratio = quizScore / quizData.length;
    if (ratio >= 0.9) return "Captain";
    if (ratio >= 0.75) return "Lieutenant";
    if (ratio >= 0.5) return "Seated Officer";
    return "Academy Student";
  }, [quizScore]);
  const currentQuiz = quizData[quizIndex];
  const answeredCount = quizAnswers.filter((answer) => typeof answer === "number").length;

  const selectQuizAnswer = (index) => {
    setQuizAnswers((prev) => {
      const next = [...prev];
      next[quizIndex] = index;
      return next;
    });
  };

  const submitQuiz = () => {
    setQuizComplete(true);
  };

  const resetQuiz = () => {
    setQuizIndex(0);
    setQuizAnswers([]);
    setQuizComplete(false);
    setCopyStatus("");
  };

  const handleCopyResult = async () => {
    const text = `Bleach Chronicles Quiz: ${quizScore}/${quizData.length} (${quizRank})`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        textarea.remove();
      }
      setCopyStatus("Result copied.");
    } catch {
      setCopyStatus("Copy failed. Please select the result card.");
    }
  };

  const renderReel = () => html`
<section className="section doc-reel" id="documentary">
      <div className="doc-intro-header">
        <h2 className="section-title">Bleach Documentary Reel</h2>
        <p className="section-subtitle">
          A single-scroll trailer narrative that traces Bleach's rise from its first arc onward.
        </p>
      </div>
      <article className="doc-panel doc-intro" id="doc-intro" data-animate data-rumble="true">
        <div className="doc-media">
          <img
            className="doc-image"
            src="assets/images/gallery/ichigo hero.jpg"
            alt="Ichigo charging into the Blood War"
            loading="lazy"
            decoding="async"
          />
          <div className="doc-glow"></div>
        </div>
        <div className="doc-copy">
          <span className="doc-time">0-20s</span>
          <h3 className="doc-title">Manga Origins</h3>
          <p className="doc-voiceover wipe-text">
            Born from the manga phenomenon, Bleach grew into a 130M+ selling legend and carved a generation of
            Soul Reapers into pop culture.
          </p>
          <p className="doc-voiceover">
            From Substitute Soul Reaper to Arrancar clashes and beyond, every arc carries a vow to protect the
            balance of worlds.
          </p>
          <div className="doc-audio">
            <button className="btn ghost" type="button" onClick=${enableAudio}>
              ${audioEnabled ? "Bass cue armed" : "Enable bass cue"}
            </button>
            <span>${audioEnabled ? "Scroll to trigger the rumble." : "Tap to unlock the audio cue."}</span>
          </div>
        </div>
      </article>
      <article className="doc-panel doc-legacy" id="doc-legacy" data-animate>
        <div className="doc-copy">
          <span className="doc-time">20-40s</span>
          <h3 className="doc-title">Anime Legacy</h3>
          <p className="doc-voiceover">
            The timeline pulses with every premiere, every film, and every turning point that shaped Bleach.
          </p>
          <div className="doc-stats">
            ${legacyStats.map(
              (stat) => html`
                <div className="stat-card">
                  <span
                    className="stat-value"
                    data-count=${stat.value}
                    data-suffix=${stat.suffix}
                  >
                    0
                  </span>
                  <span className="stat-label">${stat.label}</span>
                </div>
              `
            )}
          </div>
          <div className="legacy-timeline">
            ${legacyTimeline.map(
              (event, index) => html`
                <div className="timeline-event" style=${{ "--pulse-delay": `${index * 0.2}s` }}>
                  <span>${event.year}</span>
                  <strong>${event.label}</strong>
                </div>
              `
            )}
          </div>
        </div>
        <div className="doc-media">
          <img
            className="doc-image"
            src="assets/images/gallery/TYBW keyframes.jpg"
            alt="Quincy invasion keyframe"
            loading="lazy"
            decoding="async"
          />
          <div className="doc-glow"></div>
        </div>
      </article>
      <article className="doc-panel doc-climax" id="doc-climax" data-animate>
        <div className="climax-media">
          <canvas className="particle-canvas" aria-hidden="true"></canvas>
          <img
            className="climax-silhouette"
            src="assets/images/gallery/ichigo hero.jpg"
            alt="Ichigo silhouette"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="doc-copy">
          <span className="doc-time">40-60s</span>
          <h3 className="doc-title blood-title" data-drip="Bleach Legacy">
            Bleach Legacy
          </h3>
          <p className="doc-voiceover">
            The screen fractures. Quincy blades collide with Bankai awakenings. Every realm holds its breath.
          </p>
          <p className="blood-question" data-drip="What awaits Ichigo Kurosaki?">
            What awaits Ichigo Kurosaki?
          </p>
          <div className="button-row">
            <a className="btn primary" href="#characters">Enter the War</a>
            <a className="btn ghost" href="#streaming">Watch Now</a>
          </div>
        </div>
      </article>
    </section>
  `;

  const renderStoryModule = () => html`
<section className="section" id="story">
      <h2 className="section-title">Story & Themes</h2>
      <p className="section-subtitle">
        Bleach follows Ichigo Kurosaki, a teenager who inherits Soul Reaper powers and protects the
        balance between the living and spirit realms. The story unfolds as a spiral of duty, loss, and resolve,
        spanning Soul Society, Hueco Mundo, and the human world as Ichigo confronts fate and legacy.
      </p>
      <div className="grid">
        <div className="card">
          <h3>Duty & Balance</h3>
          <p>Shinigami protect the cycle of souls, and Ichigo must carry that balance across worlds.</p>
        </div>
        <div className="card">
          <h3>Identity & Power</h3>
          <p>Ichigo's strength evolves with the choices he makes, forcing him to accept every side of himself.</p>
        </div>
        <div className="card">
          <h3>Bonds & Sacrifice</h3>
          <p>Friendship and loyalty demand sacrifice, from captains to allies who stake everything.</p>
        </div>
      </div>
      <div className="story-visuals">
        <div className="story-grid">
          ${storyHighlights.map(
            (highlight) => html`
              <article className="story-card">
                <img
                  className="story-image"
                  src=${highlight.image}
                  alt=${`TYBW visual: ${highlight.title}`}
                  loading="lazy"
                  decoding="async"
                />
                <div className="story-overlay"></div>
                <div className="story-content">
                  <p className="tag">${highlight.chapter}</p>
                  <h3>${highlight.title}</h3>
                  <p>${highlight.summary}</p>
                </div>
              </article>
            `
          )}
        </div>
        <div className="story-trailers">
          <h3>TYBW Trailer Reels</h3>
          <p className="section-subtitle">Swap in the official trailer embed URLs when ready.</p>
          ${trailerData.map(
            (trailer) => html`
              <div className="trailer-card">
                ${trailer.src
                  ? html`
                      <iframe
                        className="trailer-frame"
                        title=${trailer.title}
                        src=${trailer.src}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    `
                  : html`
                      <iframe
                        className="trailer-frame"
                        title=${trailer.title}
                        srcDoc=${buildTrailerSrcDoc(trailer.title, trailer.poster, trailer.note)}
                        loading="lazy"
                      ></iframe>
                    `}
                <div className="trailer-meta">
                  <strong>${trailer.title}</strong>
                  <span>${trailer.note}</span>
                </div>
              </div>
            `
          )}
        </div>
      </div>
    </section>
<section className="section" id="arcs">
      <h2 className="section-title">Arc Guide</h2>
      <p className="section-subtitle">Detailed arc-by-arc overview with spoilers.</p>
      <div className="arc-list">
        ${arcData.map(
          (arc, index) => html`
            <div className="arc" data-label=${`ARC ${String(index + 1).padStart(2, "0")}`} data-status="ACTIVE">
              <div className="arc-media">
                <img
                  className="media-image vfx-drift"
                  src=${arc.image}
                  alt=${`Arc artwork: ${arc.title}`}
                  loading="lazy"
                  decoding="async"
                />
                <span className="arc-era">${arc.era}</span>
              </div>
              <div className="arc-body">
                <p className="tag">${arc.theme}</p>
                <strong>${arc.title}</strong>
                <p>${arc.description}</p>
                <p className="arc-key">${arc.key}</p>
              </div>
            </div>
          `
        )}
      </div>
    </section>
<section className="section" id="timeline">
      <h2 className="section-title">Arc Timeline</h2>
      <p className="section-subtitle">Track the key beats across each phase (spoilers).</p>
      <div className="timeline">
        <div className="timeline-track">
          ${timelineData.map(
            (item, index) => html`
              <button
                className=${`timeline-step${activeEraIndex === index ? " active" : ""}`}
                aria-pressed=${activeEraIndex === index}
                aria-label=${`${item.era} arc`}
                onClick=${() => setActiveEraIndex(index)}
                type="button"
              >
                ${item.era}
              </button>
            `
          )}
        </div>
        <div className="timeline-panel">
          <div>
            <h3>${activeEra.era}</h3>
            <p><strong>Location:</strong> ${activeEra.location}</p>
            <p><strong>Threat:</strong> ${activeEra.threat}</p>
          </div>
          <div>
            <p>${activeEra.focus}</p>
            <p>${activeEra.key}</p>
          </div>
        </div>
        <div className="timeline-controls">
          <button className="btn ghost" type="button" onClick=${showPrevEra}>Previous Arc</button>
          <button className="btn primary" type="button" onClick=${showNextEra}>Next Arc</button>
        </div>
        <div className="arc-scroll">
          <div className="arc-scroll-head">
            <h3>Arc Reel</h3>
            <p>Swipe for episode highlights and key battle zones.</p>
          </div>
          <div className="scroll-row">
            ${arcScrollData.map(
              (arc) => html`
                <div className="scroll-card">
                  <div className="scroll-thumb">
                    <img
                      className="scroll-image"
                      src=${arc.image}
                      alt=${`Arc highlight: ${arc.title}`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="scroll-meta">
                    <strong>${arc.title}</strong>
                    <span>${arc.range}</span>
                  </div>
                </div>
              `
            )}
          </div>
        </div>
      </div>
    </section>
<section className="section" id="episodes">
      <h2 className="section-title">Episode Guide</h2>
      <p className="section-subtitle">Spoiler-heavy highlights for each major arc.</p>
      <div className="episode-grid">
        ${episodeGuide.map(
          (item) => html`
            <div className="episode-card">
              ${item.image
                ? html`
                    <div className="episode-poster">
                      <img
                        src=${item.image}
                        alt=${`${item.arc} poster`}
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="episode-poster-overlay"></div>
                    </div>
                  `
                : null}
              <p className="tag">${item.range}</p>
              <h3>${item.arc}</h3>
              <p>${item.focus}</p>
              <ul>
                ${item.highlights.map((highlight) => html`<li>${highlight}</li>`)}
              </ul>
            </div>
          `
        )}
      </div>
    </section>
  `;

  const renderCharactersModule = () => html`
<section className="section" id="spotlights">
      <h2 className="section-title">Character Spotlights</h2>
      <p className="section-subtitle">
        Hover to feel the pressure of their aura and relive defining moments.
      </p>
      <div className="spotlight-grid">
        ${spotlightCharacters.map(
          (character) => html`
            <article className="spotlight-card" style=${{ "--aura-color": character.aura }}>
              <div className="spotlight-portrait">
                <img
                  className="spotlight-portrait-image"
                  src=${character.image}
                  alt=${`Portrait of ${character.name}`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="spotlight-copy">
                <p className="tag">${character.role}</p>
                <h3>${character.name}</h3>
                <p>${character.power}</p>
              </div>
            </article>
          `
        )}
      </div>
    </section>
<section className="section" id="characters">
      <h2 className="section-title">Character Explorer</h2>
      <p className="section-subtitle">
        ${loading ? "Loading from Soul Society archives..." : "Spoiler-heavy profiles with key arc outcomes."}
      </p>
      <div className="explorer-controls">
        <label className="search-field">
          <span>Search</span>
          <input
            type="search"
            placeholder="Search by name, role, or power"
            value=${searchTerm}
            onInput=${(event) => setSearchTerm(event.target.value)}
          />
        </label>
        <div className="filter-row">
          <span className="filter-label">Role</span>
          <div className="filter-chips">
            ${roleOptions.map(
              (role) => html`
                <button
                  className=${`chip${roleFilter === role ? " active" : ""}`}
                  type="button"
                  aria-pressed=${roleFilter === role}
                  aria-label=${`Filter by role: ${role}`}
                  onClick=${() => setRoleFilter(role)}
                >
                  ${role}
                </button>
              `
            )}
          </div>
        </div>
        <div className="filter-row">
          <span className="filter-label">Faction</span>
          <div className="filter-chips">
            ${factionOptions.map(
              (faction) => html`
                <button
                  className=${`chip${factionFilter === faction ? " active" : ""}`}
                  type="button"
                  aria-pressed=${factionFilter === faction}
                  aria-label=${`Filter by faction: ${faction}`}
                  onClick=${() => setFactionFilter(faction)}
                >
                  ${faction}
                </button>
              `
            )}
          </div>
        </div>
      </div>
      <p className="explorer-meta">
        Showing ${filteredCharacters.length} of ${enrichedCharacters.length} profiles.
      </p>
      <div className="grid character-grid">
        ${filteredCharacters.length === 0
          ? html`<div className="card">No matches. Try a different filter.</div>`
          : filteredCharacters.map(
              (character) => {
                const wallpaperFile = getCharacterWallpaper(character.name);
                return html`
                <div
                  className="card character-card"
                  role="button"
                  tabIndex="0"
                  onClick=${() => setSelectedCharacter(character)}
                  onKeyDown=${(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedCharacter(character);
                    }
                  }}
                >
                  ${wallpaperFile ? html`
                    <video
                      className="character-video"
                      src=${encodeURI(wallpaperFile)}
                      muted
                      loop
                      playsinline
                      autoplay
                      preload="metadata"
                    ></video>
                  ` : null}
                  <div className="character-head">
                    <p className="tag">${character.role}</p>
                    <span className="badge">${character.faction}</span>
                  </div>
                  <h3>${character.name}</h3>
                  <p>Signature power: ${character.power}</p>
                  <p className="character-summary">${character.summary}</p>
                </div>
              `
            }
          )}
      </div>
    </section>
<section className="section" id="tracker">
      <h2 className="section-title">Episode Tracker</h2>
      <p className="section-subtitle">Track your progress across the major arcs. Progress saves locally.</p>
      <div className="tracker-summary">
        <div>
          <strong>${trackerStats.watched}</strong> of <strong>${trackerStats.total}</strong> episodes watched
        </div>
        <div className="tracker-bar">
          <span style=${{ width: `${Math.round((trackerStats.watched / trackerStats.total) * 100)}%` }}></span>
        </div>
        <button className="btn ghost" type="button" onClick=${resetTracker}>Reset Progress</button>
      </div>
      <div className="tracker-grid">
        ${trackerArcs.map((arc) => {
          const hasTotal = arc.total > 0;
          const watched = hasTotal ? Math.min(trackerProgress[arc.id] ?? 0, arc.total) : 0;
          const percent = hasTotal ? Math.round((watched / arc.total) * 100) : 0;
          const badgeText = hasTotal ? `${percent}%` : "TBD";
          return html`
            <div className="tracker-card">
              <div className="tracker-head">
                <div>
                  <h3>${arc.label}</h3>
                  <span>${arc.range}</span>
                </div>
                <span className="badge">${badgeText}</span>
              </div>
              <div className="tracker-bar">
                <span style=${{ width: `${percent}%` }}></span>
              </div>
              <div className="tracker-controls">
                ${hasTotal
                  ? html`
                      <button className="btn ghost" type="button" onClick=${() => updateTracker(arc.id, watched - 1)}>
                        -
                      </button>
                      <span>${watched} / ${arc.total}</span>
                      <button className="btn ghost" type="button" onClick=${() => updateTracker(arc.id, watched + 1)}>
                        +
                      </button>
                      <button className="btn primary" type="button" onClick=${() => updateTracker(arc.id, arc.total)}>
                        Complete
                      </button>
                    `
                  : html`<span className="tag">Episodes TBD</span>`}
              </div>
            </div>
          `;
        })}
      </div>
    </section>
  `;

  const renderLoreModule = () => html`
<section className="section" id="codex">
      <h2 className="section-title">Spirit Codex</h2>
      <p className="section-subtitle">Glossary of terms, powers, and factions across the realms.</p>
      <div className="codex-controls">
        <label className="search-field">
          <span>Filter Codex</span>
          <input
            type="search"
            placeholder="Search terms like Bankai, Quincy, or Gotei 13"
            value=${codexQuery}
            onInput=${(event) => setCodexQuery(event.target.value)}
          />
        </label>
      </div>
      <div className="codex-grid">
        ${filteredGlossary.length === 0
          ? html`<div className="card">No codex entries match your search.</div>`
          : filteredGlossary.map(
              (entry) => html`
                <div className="codex-card">
                  <div className="codex-term" data-tooltip=${entry.definition}>
                    ${entry.term}
                  </div>
                  <p>${entry.definition}</p>
                  <span className="tag">${entry.tag}</span>
                </div>
              `
            )}
      </div>
    </section>
<section className="section" id="map">
      <h2 className="section-title">Realm Map</h2>
      <p className="section-subtitle">Navigate the spiritual worlds and see where each war unfolds.</p>
      <div className="map-shell">
        <div className="map-canvas">
          <div className="map-line line-living"></div>
          <div className="map-line line-hueco"></div>
          <div className="map-line line-royal"></div>
          ${mapNodes.map(
            (node, index) => html`
              <button
                className=${`map-node${activeNodeId === node.id ? " active" : ""}`}
                style=${{ left: `${node.x}%`, top: `${node.y}%`, animationDelay: `${index * 1.2}s` }}
                type="button"
                aria-pressed=${activeNodeId === node.id}
                aria-label=${`${node.name}, ${node.tag}`}
                onClick=${() => setActiveNodeId(node.id)}
              >
                <span>${node.name}</span>
              </button>
            `
          )}
        </div>
        <div className="map-panel">
          <div className="map-preview">
            <img
              className="media-image vfx-drift"
              src=${activeNode.image}
              alt=${`${activeNode.name} realm preview`}
              loading="lazy"
              decoding="async"
            />
          </div>
          <p className="tag">${activeNode.tag}</p>
          <h3>${activeNode.name}</h3>
          <p>${activeNode.detail}</p>
        </div>
      </div>
    </section>
<section className="section" id="factions">
      <h2 className="section-title">Factions</h2>
      <p className="section-subtitle">The major forces shaping destiny across the realms.</p>
      <div className="grid">
        ${factionData.map(
          (faction) => html`
            <div className="card">
              <p className="tag">${faction.vibe}</p>
              <h3>${faction.name}</h3>
              <p>${faction.role}</p>
            </div>
          `
        )}
      </div>
    </section>
  `;

  const renderStudioModule = () => html`
<section className="section" id="staff">
      <h2 className="section-title">Staff & Production</h2>
      <p className="section-subtitle">Creative forces behind the anime's direction and sound.</p>
      <div className="staff-grid">
        ${staffData.map(
          (member, index) => html`
            <article className=${`staff-card fade-up${index === 1 ? " delay" : ""}`}>
              <div className="staff-media">
                <div
                  className="staff-avatar"
                  data-initials=${member.initials}
                  style=${member.image ? { backgroundImage: `url(${member.image})` } : null}
                ></div>
                ${member.clip
                  ? html`
                      <div className="staff-reel">
                        <video className="staff-video" muted playsInline loop autoPlay poster=${member.image}>
                          <source src=${member.clip} type="video/mp4" />
                        </video>
                        <div className="play-icon">PLAY</div>
                      </div>
                    `
                  : null}
              </div>
              <div className="staff-info">
                <h3>${member.name}</h3>
                <p>${member.role}</p>
              </div>
            </article>
          `
        )}
      </div>
      <div className="cast-header">
        <h3>Cast Profiles</h3>
        <p>Voice actors who bring the main cast to life.</p>
      </div>
      <div className="cast-grid">
        ${castData.map(
          (member) => html`
            <article className="cast-card">
              <div className="cast-avatar" data-initials=${member.initials}></div>
              <div className="cast-info">
                <p className="tag">Voice</p>
                <h3>${member.character}</h3>
                <p>${member.actor}</p>
              </div>
            </article>
          `
        )}
      </div>
      <div className="logo-row">
        <span className="logo-chip">Studio Pierrot</span>
        <span className="logo-chip">Shonen Jump</span>
      </div>
    </section>
<section className="section" id="quotes">
      <h2 className="section-title">Quotes</h2>
      <p className="section-subtitle">Resolve, honor, and the will to protect.</p>
      ${pagedQuotes.map(
        (item) => html`
          <div className="quote">
            <p>"${item.quote}"</p>
            <strong>- ${item.by}</strong>
          </div>
        `
      )}
      <div className="pagination" role="navigation" aria-label="Quote pages">
        <button
          className="page-button"
          type="button"
          onClick=${() => setQuotePage(safeQuotePage - 1)}
          disabled=${safeQuotePage === 1}
        >
          Prev
        </button>
        ${Array.from({ length: totalQuotePages }).map(
          (_, index) => html`
            <button
              className=${`page-button${safeQuotePage === index + 1 ? " active" : ""}`}
              type="button"
              onClick=${() => setQuotePage(index + 1)}
              aria-current=${safeQuotePage === index + 1 ? "page" : "false"}
            >
              ${index + 1}
            </button>
          `
        )}
        <button
          className="page-button"
          type="button"
          onClick=${() => setQuotePage(safeQuotePage + 1)}
          disabled=${safeQuotePage === totalQuotePages}
        >
          Next
        </button>
      </div>
    </section>
<section className="section credits" id="credits">
      <h2 className="section-title">End Crawl</h2>
      <p className="section-subtitle">A cinematic roll of the people and studios behind TYBW.</p>
      <div className="credits-frame">
        <div className="credits-crawl">
          <p className="credits-line">Produced by Studio Pierrot</p>
          <p className="credits-line">Based on the manga by Tite Kubo</p>
          <p className="credits-line">Directed by Tomohisa Taguchi</p>
          <p className="credits-line">Music by Shiro Sagisu</p>
          <p className="credits-line">Character Design by Masashi Kudo</p>
          <div className="credits-links">
            <a href="#story">Story</a>
            <a href="#arcs">Movie</a>
            <a href="#characters">Character</a>
          </div>
        </div>
      </div>
    </section>
  `;

  const renderMediaModule = () => html`
<section className="section" id="ost">
      <h2 className="section-title">OST Playlist</h2>
      <p className="section-subtitle">Iconic themes that drive the battles and emotions.</p>
      <div className="playlist">
        ${ostData.map(
          (track) => html`
            <div className=${`playlist-item${activeTrack === track.title ? " active" : ""}`}>
              <div className="playlist-info">
                <strong>${track.title}</strong>
                <span>${track.mood}</span>
              </div>
              <div className="playlist-action">
                <button className="btn ghost" type="button" onClick=${() => setActiveTrack(track.title)}>
                  ${activeTrack === track.title ? "Now Playing" : "Play"}
                </button>
                <span>${track.length}</span>
              </div>
            </div>
          `
        )}
      </div>
    </section>
<section className="section" id="gallery">
      <h2 className="section-title">Realm Gallery</h2>
      <p className="section-subtitle">Atmospheric moments from the journey.</p>
      <div className="gallery-spotlight">
        <div
          className="spotlight-image"
          role="button"
          tabIndex="0"
          onClick=${() => openLightbox(galleryIndex)}
          onKeyDown=${(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              openLightbox(galleryIndex);
            }
          }}
        >
          ${activeGallery.video
            ? html`
                <video
                  className="media-image vfx-drift"
                  src=${encodeURI(activeGallery.video)}
                  muted
                  loop
                  playsinline
                  autoplay
                  preload="metadata"
                ></video>
              `
            : html`
                <img
                  className="media-image vfx-drift"
                  src=${activeGallery.image}
                  alt=${`${activeGallery.title} - ${activeGallery.detail}`}
                  loading="lazy"
                  decoding="async"
                />
              `}
        </div>
        <div className="spotlight-info">
          <p className="tag">Featured Frame</p>
          <h3>${activeGallery.title}</h3>
          <p>${activeGallery.detail}</p>
          <div className="spotlight-controls">
            <button className="btn ghost" type="button" onClick=${showPrevGallery}>Previous</button>
            <button className="btn primary" type="button" onClick=${showNextGallery}>Next</button>
            <button className="btn ghost" type="button" onClick=${() => openLightbox(galleryIndex)}>
              Open Lightbox
            </button>
          </div>
        </div>
      </div>
      <div className="gallery">
        ${galleryItems.map(
          (item, index) => html`
            <div
              className="gallery-tile"
              role="button"
              tabIndex="0"
              onClick=${() => openLightbox(index)}
              onKeyDown=${(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  openLightbox(index);
                }
              }}
            >
              ${item.video
                ? html`
                    <video
                      className="media-image vfx-drift"
                      src=${encodeURI(item.video)}
                      muted
                      loop
                      playsinline
                      autoplay
                      preload="metadata"
                    ></video>
                  `
                : html`
                    <img
                      className="media-image vfx-drift"
                      src=${item.image}
                      alt=${`${item.title} - ${item.detail}`}
                      loading="lazy"
                      decoding="async"
                    />
                  `}
              <div className="gallery-label">
                ${item.title}
                <span>${item.detail}</span>
              </div>
            </div>
          `
        )}
      </div>
    </section>
<section className="section streaming" id="streaming">
      <h2 className="section-title">Streaming Previews</h2>
      <p className="section-subtitle">Jump into the latest battles with official streaming hubs.</p>
      <div className="streaming-grid">
        ${streamingData.map(
          (stream) => html`
            <a
              className="stream-card"
              href=${stream.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                className="stream-image"
                src=${stream.image}
                alt=${`${stream.platform} preview still`}
                loading="lazy"
                decoding="async"
              />
              <div className="stream-overlay"></div>
              <div className="stream-content">
                <p className="tag">${stream.platform}</p>
                <strong>${stream.label}</strong>
              </div>
              <div className="stream-play">PLAY</div>
            </a>
          `
        )}
      </div>
    </section>
  `;

  const renderExtrasModule = () => html`
<section className="section" id="quiz">
      <h2 className="section-title">Bleach Trial</h2>
      <p className="section-subtitle">Test your knowledge and earn your rank.</p>
      <div className="quiz-shell">
        ${quizComplete
          ? html`
              <div className="quiz-result">
                <div className="result-card">
                  <p className="tag">Rank: ${quizRank}</p>
                  <h3>Your score: ${quizScore} / ${quizData.length}</h3>
                  <p>Best score: ${bestScore} / ${quizData.length}</p>
                  <p className="result-note">
                    Share this card or copy the result to compare with friends.
                  </p>
                  <div className="result-actions">
                    <button className="btn ghost" type="button" onClick=${handleCopyResult}>Copy Result</button>
                    <button className="btn primary" type="button" onClick=${resetQuiz}>Retry Quiz</button>
                  </div>
                  <p className="copy-status">${copyStatus}</p>
                </div>
              </div>
            `
          : html`
              <div className="quiz-card">
                <div className="quiz-progress">
                  <span>Question ${quizIndex + 1} / ${quizData.length}</span>
                  <span>${answeredCount} answered</span>
                </div>
                <h3>${currentQuiz.question}</h3>
                <div className="quiz-options">
                  ${currentQuiz.options.map(
                    (option, index) => html`
                      <button
                        className=${`quiz-option${quizAnswers[quizIndex] === index ? " selected" : ""}`}
                        type="button"
                        onClick=${() => selectQuizAnswer(index)}
                      >
                        ${option}
                      </button>
                    `
                  )}
                </div>
                <div className="quiz-controls">
                  <button
                    className="btn ghost"
                    type="button"
                    onClick=${() => setQuizIndex((value) => Math.max(0, value - 1))}
                    disabled=${quizIndex === 0}
                  >
                    Previous
                  </button>
                  ${quizIndex < quizData.length - 1
                    ? html`
                        <button
                          className="btn primary"
                          type="button"
                          onClick=${() => setQuizIndex((value) => Math.min(quizData.length - 1, value + 1))}
                          disabled=${typeof quizAnswers[quizIndex] !== "number"}
                        >
                          Next
                        </button>
                      `
                    : html`
                        <button
                          className="btn primary"
                          type="button"
                          onClick=${submitQuiz}
                          disabled=${typeof quizAnswers[quizIndex] !== "number"}
                        >
                          Submit
                        </button>
                      `}
                </div>
              </div>
            `}
      </div>
    </section>
<section className="section privacy" id="privacy">
      <h2 className="section-title">Privacy Policy</h2>
      <p className="section-subtitle">
        This fan site stores only local preferences (tabs, tracker progress, and display settings) in your browser.
        No analytics or third-party trackers are used beyond embedded media providers you choose to load.
      </p>
      <div className="card">
        <p>
          Contact us if you need your local data cleared or want to report copyright concerns.
          We do not sell, share, or transmit personal information.
        </p>
      </div>
    </section>
  `;

  const chapterConfig = [
    {
      id: "reel",
      title: "Documentary Reel",
      summary: "A cinematic scrollthrough of Bleach's rise and TYBW crescendo.",
      tag: "Chapter 01",
      accent: "rgba(227, 93, 47, 0.45)",
      sections: [{ id: "documentary", label: "Reel" }],
      content: renderReel
    },
    {
      id: "story",
      title: "Story Operations",
      summary: "Themes, arcs, timeline beats, and spoiler-heavy episode intel.",
      tag: "Chapter 02",
      accent: "rgba(242, 193, 78, 0.45)",
      sections: [
        { id: "story", label: "Themes" },
        { id: "arcs", label: "Arcs" },
        { id: "timeline", label: "Timeline" },
        { id: "episodes", label: "Episodes" }
      ],
      content: renderStoryModule
    },
    {
      id: "characters",
      title: "Character Vault",
      summary: "Spotlights, full profiles, and your episode tracker status.",
      tag: "Chapter 03",
      accent: "rgba(96, 182, 255, 0.45)",
      sections: [
        { id: "spotlights", label: "Spotlights" },
        { id: "characters", label: "Explorer" },
        { id: "tracker", label: "Tracker" }
      ],
      content: renderCharactersModule
    },
    {
      id: "lore",
      title: "Lore Systems",
      summary: "Codex entries, realm navigation, and faction dossiers.",
      tag: "Chapter 04",
      accent: "rgba(72, 170, 160, 0.45)",
      sections: [
        { id: "codex", label: "Codex" },
        { id: "map", label: "Map" },
        { id: "factions", label: "Factions" }
      ],
      content: renderLoreModule
    },
    {
      id: "studio",
      title: "Studio & Cast",
      summary: "Staff profiles, quote archive, and the end crawl sequence.",
      tag: "Chapter 05",
      accent: "rgba(217, 177, 95, 0.45)",
      sections: [
        { id: "staff", label: "Staff" },
        { id: "quotes", label: "Quotes" },
        { id: "credits", label: "Credits" }
      ],
      content: renderStudioModule
    },
    {
      id: "media",
      title: "Media Vault",
      summary: "OST playlist, gallery stills, and streaming previews.",
      tag: "Chapter 06",
      accent: "rgba(227, 93, 47, 0.35)",
      sections: [
        { id: "ost", label: "OST" },
        { id: "gallery", label: "Gallery" },
        { id: "streaming", label: "Streaming" }
      ],
      content: renderMediaModule
    },
    {
      id: "extras",
      title: "Extras & Policies",
      summary: "Quiz your rank and review privacy details before deploy.",
      tag: "Chapter 07",
      accent: "rgba(255, 80, 80, 0.35)",
      sections: [
        { id: "quiz", label: "Quiz" },
        { id: "privacy", label: "Privacy" }
      ],
      content: renderExtrasModule
    }
  ];
  const prevChapterIndex = (activeChapter - 1 + chapterCount) % chapterCount;
  const nextChapterIndex = (activeChapter + 1) % chapterCount;
  return html`
    <div className="blood-cursor" aria-hidden="true"></div>
    <section className="hero tybw-hero" id="tybw">
      <div className="hero-visuals hero-reel" aria-hidden="true">
      <video
        className="hero-wallpaper"
        src=${encodeURI(heroWallpaper?.file ?? "")}
        muted
        loop
        playsinline
        autoplay
        preload="metadata"
      ></video>
        ${tybwHeroSlides.map(
          (slide, index) => html`
            <div className="reel-slide" style=${{ "--delay": `${index * 6}s` }}>
              <img
                className="hero-layer reel-image"
                data-parallax
                data-speed=${(0.04 + index * 0.01).toFixed(2)}
                src=${slide.image}
                alt=${slide.alt}
                loading="eager"
                decoding="async"
              />
            </div>
          `
        )}
      </div>
      <img
        className="hero-figure hero-layer"
        data-parallax
        data-speed="0.12"
        src="assets/images/gallery/ichigo hero.jpg"
        alt="Ichigo Kurosaki charging into battle"
        loading="eager"
        decoding="async"
      />
      <div className="hero-copy">
        <span className="system-label">MODULE 01 / INTRO</span>
        <span className="intro-label intro-burst">BLEACH CHRONICLES</span>
        <span className="jp-accent" aria-hidden="true"></span>
        <h1 className="hero-title">Bleach Chronicles</h1>
        <p className="intro-lede">
          From Karakura Town to Soul Society and Hueco Mundo, Bleach follows Ichigo Kurosaki as he learns the
          weight of protecting both the living and the dead.
        </p>
        <div className="intro-lines">
          <p className="intro-line delay-1">130M+ manga copies sold worldwide.</p>
          <p className="intro-line delay-2">366 episodes carved the anime legacy.</p>
          <p className="intro-line delay-3">The journey begins now.</p>
        </div>
        <div className="button-row hero-actions">
          <a className="btn primary" href="#hub">Enter Codex</a>
          <a className="btn ghost" href="#documentary">Watch the Reel</a>
        </div>
      </div>
      <div className="hero-card hero-brief cyber-panel">
        <p className="tag">Series Briefing</p>
        <h3>Bleach Overview</h3>
        <p>Ichigo awakens as a Substitute Soul Reaper and is pulled into wars across realms.</p>
        <p>Frontlines: Karakura Town, Soul Society, Hueco Mundo.</p>
        <p>Allies mobilized: Rukia, Uryu, Orihime, Gotei 13.</p>
      </div>
      <div className="hero-prompt">
        <span>Scroll to access the cyberpunk command modules.</span>
      </div>
    </section>

    <section className="section telemetry-strip" id="telemetry">
      <div className="section-head">
        <p className="system-label">MODULE 02 / STATUS</p>
        <h2 className="section-title">Power Index</h2>
        <p className="section-subtitle">Live telemetry from the Thousand-Year Blood War front.</p>
      </div>
      <div className="telemetry-grid">
        <div className="telemetry-item">
          <span className="telemetry-label">CAPTAINS ENGAGED</span>
          <span className="telemetry-value">13</span>
          <span className="telemetry-status is-alert">ACTIVE</span>
        </div>
        <div className="telemetry-item">
          <span className="telemetry-label">QUINCY PORTALS</span>
          <span className="telemetry-value">ONLINE</span>
          <span className="telemetry-status">STABLE</span>
        </div>
        <div className="telemetry-item">
          <span className="telemetry-label">BLOOD WAR</span>
          <span className="telemetry-value">ESCALATING</span>
          <span className="telemetry-status is-alert">ALERT</span>
        </div>
      </div>
    </section>

    <section className="section featured-modules" id="featured">
      <p className="system-label">MODULE 03 / OVERVIEW</p>
      <h2 className="section-title">Featured Modules</h2>
      <p className="section-subtitle">Core dossiers distilled for first contact. Tap to unlock the full archive.</p>
      <div className="feature-grid">
        <article className="feature-card">
          <p className="micro-label">ARC FILES</p>
          <h3>Arc Guide</h3>
          <p>Six arcs mapped from Karakura to the Blood War climax.</p>
          <a className="btn ghost" href="#arcs">Open Arcs</a>
        </article>
        <article className="feature-card">
          <p className="micro-label">PERSONNEL</p>
          <h3>Character Matrix</h3>
          <p>Captains, Quincy, allies, and rival factions tracked in one grid.</p>
          <a className="btn ghost" href="#characters">Open Characters</a>
        </article>
        <article className="feature-card">
          <p className="micro-label">DATASTREAM</p>
          <h3>Arc Timeline</h3>
          <p>Chronological beats, premieres, and turning points.</p>
          <a className="btn ghost" href="#timeline">Open Timeline</a>
        </article>
      </div>
    </section>

    <section className="section showcase" id="showcase">
      <p className="system-label">MODULE 04 / SHOWCASE</p>
      <h2 className="section-title">Neon Showcase</h2>
      <p className="section-subtitle">Curated stills from the saga, tuned for the cyberpunk archive.</p>
      <div className="showcase-grid">
                ${featuredGallery.map((item) => html`
          <article className="showcase-card">
            <div className="showcase-media">
              <img className="media-image" src=${item.image} alt=${item.title} loading="lazy" decoding="async" />
            </div>
            <div className="showcase-meta">
              <span className="micro-label">${item.title}</span>
              <strong>${item.detail}</strong>
            </div>
          </article>
        `)}
      </div>
      <div className="button-row">
        <a className="btn ghost" href="#gallery">Open Gallery</a>
      </div>
    </section>

    <section className="section streaming-cta" id="streaming-cta">
      <div className="cta-panel">
        <p className="system-label">MODULE 05 / STREAM</p>
        <h2 className="section-title">Streaming Uplink</h2>
        <p className="section-subtitle">Jump into official streaming hubs and the OST vault.</p>
        <div className="button-row">
          <a className="btn primary" href="#streaming">Open Streaming</a>
          <a className="btn ghost" href="#ost">Open OST</a>
        </div>
      </div>
    </section>
    <section className="section holo-carousel" id="hub">
      <div className="carousel-intro">
        <p className="deck-eyebrow">Holo-Carousel Hub</p>
        <h2 className="section-title">Holo-Carousel Hub</h2>
        <p className="section-subtitle">
          Swipe left or right to rotate through chapters. Only one dossier is live at a time.
        </p>
      </div>
      <div
        className="carousel-stage"
        role="region"
        aria-roledescription="carousel"
        aria-label="Bleach chapter deck"
      >
        ${chapterConfig.map((chapter, index) => {
          const state = index === activeChapter
            ? "is-active"
            : index === prevChapterIndex
              ? "is-prev"
              : index === nextChapterIndex
                ? "is-next"
                : "is-hidden";
          return html`
            <article
              className=${`chapter-panel ${state}`}
              style=${{ "--chapter-accent": chapter.accent }}
              aria-hidden=${index === activeChapter ? "false" : "true"}
            >
              <div className="chapter-head">
                <div className="chapter-head-top">
                  <div className="chapter-head-copy">
                    <span className="chapter-tag">${chapter.tag}</span>
                    <h2>${chapter.title}</h2>
                    <p className="chapter-subtitle">${chapter.summary}</p>
                  </div>
                  <span className="chapter-index">
                    ${String(index + 1).padStart(2, "0")} / ${String(chapterCount).padStart(2, "0")}
                  </span>
                </div>
                <div className="chapter-nav">
                  ${chapter.sections.map(
                    (section) => html`
                      <button
                        className="chapter-chip"
                        type="button"
                        onClick=${() => jumpToChapterSection(section.id)}
                      >
                        ${section.label}
                      </button>
                    `
                  )}
                </div>
              </div>
              <div className="chapter-body">
                ${chapter.content()}
              </div>
            </article>
          `;
        })}
      </div>
      <div className="carousel-controls">
        <button className="carousel-button" type="button" onClick=${goPrevChapter}>Prev</button>
        <div className="carousel-dots">
          ${chapterConfig.map(
            (_, index) => html`
              <button
                className=${`carousel-dot${index === activeChapter ? " active" : ""}`}
                type="button"
                aria-label=${`Go to chapter ${index + 1}`}
                onClick=${() => setActiveChapter(index)}
              ></button>
            `
          )}
        </div>
        <button className="carousel-button" type="button" onClick=${goNextChapter}>Next</button>
      </div>
    </section>
${lightboxOpen
      ? html`
          <div className="lightbox" onClick=${() => setLightboxOpen(false)}>
            <div className="lightbox-card" onClick=${(event) => event.stopPropagation()}>
              <button className="lightbox-close" type="button" onClick=${() => setLightboxOpen(false)}>
                Close
              </button>
              <div className="lightbox-image">
                <img
                  className="media-image"
                  src=${activeGallery.image}
                  alt=${`${activeGallery.title} - ${activeGallery.detail}`}
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div className="lightbox-info">
                <h3>${activeGallery.title}</h3>
                <p>${activeGallery.detail}</p>
              </div>
              <div className="lightbox-controls">
                <button className="btn ghost" type="button" onClick=${showPrevGallery}>Previous</button>
                <button className="btn primary" type="button" onClick=${showNextGallery}>Next</button>
              </div>
            </div>
          </div>
        `
      : null}

    ${selectedCharacter
      ? html`
          <div className="modal" onClick=${() => setSelectedCharacter(null)}>
            <div className="modal-card" onClick=${(event) => event.stopPropagation()}>
              <button className="modal-close" type="button" onClick=${() => setSelectedCharacter(null)}>
                Close
              </button>
              <p className="tag">${selectedCharacter.role}</p>
              <h3>${selectedCharacter.name}</h3>
              <p className="modal-meta">Faction: ${selectedCharacter.faction}</p>
              <p>${selectedCharacter.summary}</p>
              <p>Signature power: ${selectedCharacter.power}</p>
              ${selectedCharacter.abilities
                ? html`
                    <div className="modal-abilities">
                      <strong>Abilities</strong>
                      <ul>
                        ${selectedCharacter.abilities.map((ability) => html`<li>${ability}</li>`)}
                      </ul>
                    </div>
                  `
                : null}
            </div>
          </div>
        `
      : null}
  `;
}

const root = ReactDOM.createRoot(document.getElementById("app"));
root.render(html`<${App} />`);




