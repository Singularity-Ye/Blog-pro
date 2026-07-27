import master from '../assets/images/blog/interior/master.webp';
import leftShelf from '../assets/images/blog/interior/left-shelf.webp';
import centerDesk from '../assets/images/blog/interior/center-desk.webp';
import travelZone from '../assets/images/blog/interior/travel-zone.webp';
import rightShelf from '../assets/images/blog/interior/right-shelf.webp';
import scrollZone from '../assets/images/blog/interior/scroll-zone.webp';
import exteriorSkyBg from '../assets/images/blog/exterior/exterior-sky-bg.webp';
import exteriorHouseMain from '../assets/images/blog/exterior/exterior-house-main.webp';
import exteriorPlatformForeground from '../assets/images/blog/exterior/exterior-platform-foreground.webp';
import exteriorFrog from '../assets/images/blog/exterior/frogg.webp';
import exteriorFrogGuide from '../assets/images/blog/exterior/frog.webp';
import exteriorFrogLantern from '../assets/images/blog/exterior/froggg.webp';
import notesSource from '../assets/images/blog/proto/notes/notes001.webp';
import notesStack from '../assets/images/blog/proto/notes/stack.webp';
import mapbookSource from '../assets/images/blog/proto/mapbook/source.webp';

// ── 导入新博客页的精简视觉资产 ─────────────────────────────────────
import bgMain from '../assets/images/blog/overview/background.webp';
import bgWall from '../assets/images/blog/indoor/background.webp';
import bgFores from '../assets/images/blog/outdoor/background.webp';
import bgTravel from '../assets/images/blog/travel/background.webp';
import bgArchive from '../assets/images/blog/archive/background.webp';
import bgWorkshop from '../assets/images/blog/workshop/background.webp';
import bgHallway from '../assets/images/blog/junction/background.webp';
import bgMinimap from '../assets/images/blog/shared/minimap-background.webp';

import leafGreen from '../assets/images/blog/indoor/leaf-green.webp';
import leafGold from '../assets/images/blog/indoor/leaf-gold.webp';
import scrollBamboo from '../assets/images/blog/outdoor/scroll-bamboo.webp';
import scrollJade from '../assets/images/blog/outdoor/scroll-jade.webp';
import scrollOpen from '../assets/images/blog/shared/scroll-open.webp';

import mapBook from '../assets/images/blog/shared/map-book.webp';
import mapCutout from '../assets/images/blog/travel/map-cutout.webp';
import mapOpen from '../assets/images/blog/travel/map-open.webp';
import noteBox from '../assets/images/blog/shared/note-box.webp';
import drawer from '../assets/images/blog/shared/drawer.webp';
import blueprint from '../assets/images/blog/shared/blueprint.webp';
import scroll from '../assets/images/blog/shared/scroll.webp';
import mapScroll from '../assets/images/blog/travel/map-scroll.webp';
import parchmentReader from '../assets/images/blog/shared/parchment-reader.webp';
import oceanMap from '../assets/images/blog/shared/ocean-map.webp';

// Cropped environmental items
import travelMap from '../assets/images/blog/travel/travel-map.webp';
import travelScroll from '../assets/images/blog/travel/travel-scroll.webp';
import archiveDrawer from '../assets/images/blog/archive/drawer.webp';
import archiveNoteBox from '../assets/images/blog/archive/note-box.webp';
import archiveIndexBg from '../assets/images/blog/archive/archive-drawer.webp';
import archiveDrawerStack01 from '../assets/images/blog/archive/drawer-stack01.webp';
import archiveDrawerStack02 from '../assets/images/blog/archive/drawer-stack02.webp';
import workshopBlueprint from '../assets/images/blog/workshop/workshop-blueprint-old.webp';
import workshopScroll from '../assets/images/blog/workshop/workshop-scroll-old.webp';
import workshopBlueprintMap from '../assets/images/blog/workshop/blueprint-map.webp';
import workshopPotions from '../assets/images/blog/workshop/potions.webp';
import workshopAstrolabe from '../assets/images/blog/workshop/astrolabe.webp';

export const BLOG_ASSETS = {
  interior: {
    master,
    leftShelf,
    centerDesk,
    travelZone,
    rightShelf,
    scrollZone,
  },
  exterior: {
    skyBg: exteriorSkyBg,
    houseMain: exteriorHouseMain,
    platformForeground: exteriorPlatformForeground,
    frog: exteriorFrog,
    frogGuide: exteriorFrogGuide,
    frogLantern: exteriorFrogLantern,
  },
  proto: {
    notes: {
      source: notesSource,
      stack: notesStack,
    },
    mapbook: {
      source: mapbookSource,
    },
  },
};

export const BLOG_NEW_ASSETS = {
  bgMain,
  bgWall,
  bgFores,
  bgTravel,
  bgArchive,
  bgWorkshop,
  bgHallway,
  bgMinimap,
  leafGreen,
  leafGold,
  scrollBamboo,
  scrollJade,
  scrollOpen,
  mapBook,
  mapCutout,
  mapOpen,
  noteBox,
  drawer,
  blueprint,
  scroll,
  mapScroll,
  parchmentReader,
  oceanMap,
  travelMap,
  travelScroll,
  archiveDrawer,
  archiveNoteBox,
  archiveIndexBg,
  archiveDrawerStack01,
  archiveDrawerStack02,
  workshopBlueprint,
  workshopScroll,
  workshopBlueprintMap,
  workshopPotions,
  workshopAstrolabe,
};

export const getBlogAssetByKey = (assetKey) => {
  return assetKey.split('.').reduce((current, key) => current?.[key], BLOG_ASSETS.proto);
};
