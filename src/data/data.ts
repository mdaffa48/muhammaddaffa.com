import showcaseVideo from "../assets/zweapon/showcase.mp4";
import showcasePoster from "../assets/zweapon/showcase.webp";
import inspectVideo from "../assets/zweapon/inspect.mp4";
import inspectPoster from "../assets/zweapon/inspect.webp";
import reloadVideo from "../assets/zweapon/reload.mp4";
import reloadPoster from "../assets/zweapon/reload.webp";
import walkingVideo from "../assets/zweapon/walking.mp4";
import walkingPoster from "../assets/zweapon/walking.webp";
import medicalVideo from "../assets/zweapon/medical.mp4";
import medicalPoster from "../assets/zweapon/medical.webp";
import utilityVideo from "../assets/zweapon/utility.mp4";
import utilityPoster from "../assets/zweapon/utility.webp";
import progressionVideo from "../assets/zweapon/progression.mp4";
import progressionPoster from "../assets/zweapon/progression.webp";
import fullMap from "../assets/minepiece/east-blue.mp4";
import fullMapPoster from "../assets/minepiece/east-blue.webp";
import minimap from "../assets/minepiece/minimap.mp4";
import minimapPoster from "../assets/minepiece/minimap.webp";
import dialogue from "../assets/minepiece/dialogue.mp4";
import dialoguePoster from "../assets/minepiece/dialogue.webp";
import questLog from "../assets/minepiece/quest-log.mp4";
import questLogPoster from "../assets/minepiece/quest-log.webp";
import saicoMask from "../assets/img/saico_mask.mp4";
import pets from "../assets/img/pets.mp4";
import boosterSets from "../assets/img/booster_sets.mp4";
import rottenCrops from "../assets/img/rotten_crops.mp4";
import nextGens from "../assets/img/nextgens.png";
import chunkCollector from "../assets/img/chunk_collector.mp4";
import playerBillboard from "../assets/img/player_billboard.png";
import itemSkins from "../assets/img/itemskins.jpeg";

import overviewVideo from "../../old/img/itemskins/plugin-preview.mp4";
import physicalSkinVideo from "../../old/img/itemskins/physical-skin-preview.mp4";
import physicalSkinPoster from "../../old/img/itemskins/physical_skin.png";

export interface WorkDemo {
  folder?: { title: string; demos: WorkDemo[] };
  id: number;
  title: string;
  video?: string;
  hasAudio?: boolean;
  img?: string;
  tags: string[];
  alt: string;
  href: string;
}

export interface WorkProject {
  id: number;
  title: string;
  content: [WorkDemo, ...WorkDemo[]];
}

export const tabs: WorkProject[] = [
  {
    id: 10,
    title: "Weapon Mechanics",
    content: [
      {
        id: 14,
        title: "Weapon showcase",
        video: showcaseVideo,
        hasAudio: true,
        img: showcasePoster,
        tags: ["gameplay", "first person", "sound design"],
        alt: "The AK-47 cycles through three views before the Barrett M82, revolver, shotgun, flamethrower and minigun appear.",
        href: "",
      },
      {
        id: 15,
        title: "Inspect",
        video: inspectVideo,
        hasAudio: true,
        img: inspectPoster,
        tags: ["animation", "first person", "3D models"],
        alt: "A stationary first-person view shows five models turning in the character’s hands.",
        href: "",
      },
      {
        id: 21,
        title: "Reload Animation",
        video: reloadVideo,
        hasAudio: true,
        img: reloadPoster,
        tags: ["animation", "3D models", "sound design"],
        alt: "Seven reload animations, including a revolver, a shotgun with individual shells and a flamethrower.",
        href: "",
      },
      {
        id: 22,
        title: "Walking",
        video: walkingVideo,
        hasAudio: true,
        img: walkingPoster,
        tags: ["animation", "first person", "movement"],
        alt: "The player walks down a city street, sprints, jumps over a striped barrier and keeps running after landing.",
        href: "",
      },
      {
        id: 16,
        title: "Medical Items Animation",
        video: medicalVideo,
        hasAudio: true,
        img: medicalPoster,
        tags: ["animation", "medical items", "survival"],
        alt: "The character wraps a military bandage, uses an antidote and takes infection suppressant pills.",
        href: "",
      },
      {
        id: 23,
        title: "Utility Items Animation",
        video: utilityVideo,
        img: utilityPoster,
        tags: ["animation", "first person", "utility items"],
        alt: "Five first-person utility item animations show the character’s hands against a stone courtyard.",
        href: "",
      },
      {
        id: 18,
        title: "Item progression",
        video: progressionVideo,
        img: progressionPoster,
        tags: ["inventory", "rarity", "progression"],
        alt: "The vanilla inventory cycles through 19 item tooltips, from Common to Mythic.",
        href: "",
      },
    ],
  },
  {
    id: 9,
    title: "play.minepiece.net",
    content: [
      {
        id: 10,
        title: "Fullscreen map",
        video: fullMap,
        img: fullMapPoster,
        tags: ["exploration", "maps", "multiplayer"],
        alt: "The East Blue map pans to a fog-covered island and zooms in on player heads around Fuchsia.",
        href: "",
      },
      {
        id: 11,
        title: "Minimap",
        video: minimap,
        img: minimapPoster,
        tags: ["navigation", "HUD", "multiplayer"],
        alt: "The circular minimap tracks movement through Fuchsia and shows nearby players.",
        href: "",
      },
      {
        id: 12,
        title: "NPC dialogue",
        video: dialogue,
        img: dialoguePoster,
        tags: ["dialogue", "pixel art", "RPG"],
        alt: "Nami spots a channel through the reef and responds when the player offers to take the helm.",
        href: "",
      },
      {
        id: 13,
        title: "QuestDialog",
        video: questLog,
        img: questLogPoster,
        tags: ["quests", "progress", "RPG"],
        alt: "The quest log switches between Main, Side, and Daily quests and filters them by progress.",
        href: "",
      },
    ],
  },
  {
    id: 8,
    title: "ItemSkins",
    content: [
      {
        id: 8,
        title: "Overview",
        tags: ["cosmetics", "eula friendly", "exciting", "unique"],
        video: overviewVideo,
        img: itemSkins,
        alt: "ItemSkins plugin",
        href: "https://www.spigotmc.org/resources/itemskins-switch-your-items-texture.97459/",
      },
      {
        id: 9,
        title: "Physical skins",
        tags: ["cosmetics", "custom items"],
        video: physicalSkinVideo,
        img: physicalSkinPoster,
        alt: "Applying a physical ItemSkins skin",
        href: "https://www.spigotmc.org/resources/itemskins-switch-your-items-texture.97459/",
      },
    ],
  },
  {
    id: 11,
    title: "Others",
    content: [
      {
        id: 1,
        title: "SaicoPvP's Mask",
        tags: ["farming", "fun", "rpg", "grinding", "mythical"],
        video: saicoMask,
        alt: "SaicoPvP Mask Plugin",
        href: "",
      },
      {
        id: 2,
        title: "Player Billboard",
        tags: ["useful", "fun", "economy"],
        img: playerBillboard,
        alt: "Player Billboard plugin preview",
        href: "",
      },
      {
        id: 3,
        title: "Booster Sets",
        tags: ["skyblock", "farming", "economy", "rpg", "fun", "grinding"],
        video: boosterSets,
        alt: "Motion Graphics",
        href: "",
      },
      {
        id: 4,
        title: "Chunk Collector",
        tags: ["skyblock", "farming", "economy", "useful", "grinding"],
        video: chunkCollector,
        alt: "Chunk Collector Plugin",
        href: "",
      },
      {
        id: 5,
        title: "Pets",
        tags: ["smp", "survival", "exciting", "grinding"],
        video: pets,
        alt: "Pets Plugin",
        href: "",
      },
      {
        id: 6,
        title: "Haunted Crops",
        tags: ["smp", "survival", "exciting", "mechanics", "challenging"],
        video: rottenCrops,
        alt: "Haunted Crops Plugin",
        href: "",
      },
      {
        id: 7,
        title: "NextGens",
        tags: ["tycoon", "roblox", "exciting", "gameplay", "gamemodes"],
        img: nextGens,
        alt: "NextGens plugin",
        href: "https://www.spigotmc.org/resources/nextgens-minecraft-gens-tycoon-plugin.111857/",
      },
    ],
  },
];
