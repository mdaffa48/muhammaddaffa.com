import showcaseVideo from "../assets/zweapon/showcase.mp4";
import showcasePoster from "../assets/zweapon/showcase.webp";
import combatVideo from "../assets/zweapon/combat.mp4";
import combatPoster from "../assets/zweapon/combat.webp";
import minigunVideo from "../assets/zweapon/minigun.mp4";
import minigunPoster from "../assets/zweapon/minigun.webp";
import ak47Video from "../assets/zweapon/ak47.mp4";
import ak47Poster from "../assets/zweapon/ak47.webp";
import medicalVideo from "../assets/zweapon/medical.mp4";
import medicalPoster from "../assets/zweapon/medical.webp";
import survivalVideo from "../assets/zweapon/survival.mp4";
import survivalPoster from "../assets/zweapon/survival.webp";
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

interface WorkDemo {
  id: number;
  title: string;
  video?: string;
  img?: string;
  tags: string[];
  alt: string;
  href: string;
  description: string;
}

export interface WorkProject {
  id: number;
  title: string;
  content: [WorkDemo, ...WorkDemo[]];
}

export const tabs: WorkProject[] = [
  {
    id: 10,
    title: "ZWeapon",
    content: [
      {
        id: 14,
        title: "Weapon showcase",
        video: showcaseVideo,
        img: showcasePoster,
        tags: ["3D models", "first person", "animation"],
        alt: "Four first-person models appear in an overgrown warehouse courtyard.",
        href: "",
        description:
          "The character switches between four custom models. Watch how the hands change position during the inspection animation.",
      },
      {
        id: 15,
        title: "Combat animations",
        video: combatVideo,
        img: combatPoster,
        tags: ["animation", "first person", "3D models"],
        alt: "First-person AK-47 inspection and reload animations followed by a shotgun reload.",
        href: "",
        description:
          "The AK-47 inspection and reload play in one continuous shot. The shotgun animation repeats for each shell.",
      },
      {
        id: 19,
        title: "Minigun",
        video: minigunVideo,
        img: minigunPoster,
        tags: ["gameplay", "animation", "sound design"],
        alt: "First-person gameplay shows the minigun spinning up and firing in a warehouse courtyard.",
        href: "",
        description:
          "The barrels spin up before the first burst. Unmute the clip to hear the motor wind down between bursts.",
      },
      {
        id: 20,
        title: "AK-47",
        video: ak47Video,
        img: ak47Poster,
        tags: ["gameplay", "animation", "sound design"],
        alt: "First-person view of the AK-47 firing in a warehouse courtyard as casings fly past the camera.",
        href: "",
        description:
          "The player empties a full magazine in one continuous burst. Each of the 29 shots has a matching sound cue.",
      },
      {
        id: 16,
        title: "Medical items",
        video: medicalVideo,
        img: medicalPoster,
        tags: ["animation", "medical items", "survival"],
        alt: "The player uses an antidote and wraps a military bandage around their arm.",
        href: "",
        description:
          "An antidote animation leads into a military bandage wrap. The roll gets smaller as each layer appears on the character’s arm.",
      },
      {
        id: 17,
        title: "Survival effects",
        video: survivalVideo,
        img: survivalPoster,
        tags: ["infection", "status effects", "survival"],
        alt: "A green border fades from the screen as an infection suppressant takes effect.",
        href: "",
        description:
          "The green border signals infection. A suppressant pauses its progression for three minutes, giving the player time to find a cure.",
      },
      {
        id: 18,
        title: "Item progression",
        video: progressionVideo,
        img: progressionPoster,
        tags: ["inventory", "rarity", "progression"],
        alt: "Inventory tooltips compare five rarity tiers with sample XP and ascension stars.",
        href: "",
        description:
          "Compare Common through Mythic items. Each tooltip shows rolled stats alongside sample levels, XP and ascension stars.",
      },
    ],
  },
  {
    id: 9,
    title: "Minepiece",
    content: [
      {
        id: 10,
        title: "Fullscreen map",
        video: fullMap,
        img: fullMapPoster,
        tags: ["exploration", "maps", "multiplayer"],
        alt: "The East Blue map pans to a fog-covered island and zooms in on player heads around Fuchsia.",
        href: "",
        description:
          "Pan across East Blue to find an island hidden in the fog. Zoom in on Fuchsia and each nearby player appears as a head on the map.",
      },
      {
        id: 11,
        title: "Minimap",
        video: minimap,
        img: minimapPoster,
        tags: ["navigation", "HUD", "multiplayer"],
        alt: "The circular minimap tracks movement through Fuchsia and shows nearby players.",
        href: "",
        description:
          "The minimap follows you through Fuchsia. A moving arrow shows which way you’re facing, and dots mark other players nearby.",
      },
      {
        id: 12,
        title: "NPC dialogue",
        video: dialogue,
        img: dialoguePoster,
        tags: ["dialogue", "pixel art", "RPG"],
        alt: "Nami spots a channel through the reef and responds when the player offers to take the helm.",
        href: "",
        description:
          "Nami has spotted a way through the reef. Her portrait stays beside the conversation as the text appears, then your choice of reply determines what she says next.",
      },
      {
        id: 13,
        title: "QuestDialog",
        video: questLog,
        img: questLogPoster,
        tags: ["quests", "progress", "RPG"],
        alt: "The quest log switches between Main, Side, and Daily quests and filters them by progress.",
        href: "",
        description:
          "Switch between Main, Side, and Daily quests to check individual objectives. Filter the list to see what’s still in progress or revisit completed quests.",
      },
    ],
  },
  {
    id: 1,
    title: "SaicoPvP's Mask",
    content: [
      {
        id: 1,
        title: "SaicoPvP's Mask",
        tags: ["farming", "fun", "rpg", "grinding", "mythical"],
        video: saicoMask,
        alt: "SaicoPvP Mask Plugin",
        href: "",
        description:
          "A premium replica of the SaicoPvP's Mask plugin, featuring 41 unique mask types and 4 distinct rarities. Completed with a mask salvager feature that turns players' unused masks into fragments and a built-in shop system. Highly customizable plugin offers unparalleled flexibility and excitement for your server.",
      },
    ],
  },
  {
    id: 2,
    title: "Player Billboard",
    content: [
      {
        id: 2,
        title: "Player Billboard",
        tags: ["useful", "fun", "economy"],
        img: playerBillboard,
        alt: "Player Billboard plugin preview",
        href: "",
        description:
          "A sophisticated billboard plugin that allows players to rent specific slots for promotional activities using in-game currency. With a built-in timer, players can effortlessly customize the display name and lore for their advertisements, enhancing the gaming experience.",
      },
    ],
  },
  {
    id: 3,
    title: "Booster Sets",
    content: [
      {
        id: 3,
        title: "Booster Sets",
        tags: ["skyblock", "farming", "economy", "rpg", "fun", "grinding"],
        video: boosterSets,
        alt: "Motion Graphics",
        href: "",
        description:
          "A powerful booster plugin designed to accelerate player progression. With the ability to create unlimited booster sets and featuring 6 custom enchantments, this plugin also includes a built-in custom currency, offering unparalleled flexibility and excitement for your server.",
      },
    ],
  },
  {
    id: 4,
    title: "Chunk Collector",
    content: [
      {
        id: 4,
        title: "Chunk Collector",
        tags: ["skyblock", "farming", "economy", "useful", "grinding"],
        video: chunkCollector,
        alt: "Chunk Collector Plugin",
        href: "",
        description:
          "An ultra-lightweight chunk collector plugin that automatically gathers drops from mobs. Featuring an autosell function, this collector can hold an unlimited amount of items, providing a seamless and enriched experience for players.",
      },
    ],
  },
  {
    id: 5,
    title: "Pets",
    content: [
      {
        id: 5,
        title: "Pets",
        tags: ["smp", "survival", "exciting", "grinding"],
        video: pets,
        alt: "Pets Plugin",
        href: "",
        description: "A craftable pets with unique abilities designed to aid player progression. Players can equip up to 3 pets simultaneously and enjoy a variety of toggleable options to customize their experience.",
      },
    ],
  },
  {
    id: 6,
    title: "Haunted Crops",
    content: [
      {
        id: 6,
        title: "Haunted Crops",
        tags: ["smp", "survival", "exciting", "mechanics", "challenging"],
        video: rottenCrops,
        alt: "Haunted Crops Plugin",
        href: "",
        description: "Haunted Crops plugin, bringing an exciting challenge to players and transforming the ordinary Minecraft farming activity into a thrilling experience.",
      },
    ],
  },
  {
    id: 7,
    title: "NextGens",
    content: [
      {
        id: 7,
        title: "NextGens",
        tags: ["tycoon", "roblox", "exciting", "gameplay", "gamemodes"],
        img: nextGens,
        alt: "NextGens plugin",
        href: "https://www.spigotmc.org/resources/nextgens-minecraft-gens-tycoon-plugin.111857/",
        description:
          "Introducing the NextGens plugin, inspired by the popular tycoon gamemode from Roblox. Offering a variety of unique features, this exclusive addition sets a new standard for engaging and dynamic gameplay, showcasing the best experience available in the market.",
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
        description:
          "ItemSkins is a revolutionary plugin that uses custom model data to provide a seamless and user-friendly experience for your players. This plugin works by manipulating the custom model data of items, which means that when a player changes the skin of an item, we can alter the custom model data to reflect that change, transferring data such as nbt tags, and enchantments to prevent data loss from the item.",
      },
      {
        id: 9,
        title: "Physical skins",
        tags: ["cosmetics", "custom items"],
        video: physicalSkinVideo,
        img: physicalSkinPoster,
        alt: "Applying a physical ItemSkins skin",
        href: "https://www.spigotmc.org/resources/itemskins-switch-your-items-texture.97459/",
        description: "Drag a physical skin onto a compatible item to apply it.",
      },
    ],
  },
];
