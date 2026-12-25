import * as Icon from "./icons";
import cove from "./photos/cove.webp";
import pier from "./photos/pier.webp";
import stars from "./photos/stars.webp";
import summit from "./photos/summit.webp";

/** From Unsplash, under its license: https://unsplash.com/license */
export const PHOTOS = [
  {
    id: "pier",
    label: "Pier",
    icon: Icon.Pier,
    src: pier,
    focus: "42%",
    by: "Stefanus Martanto Setyo Husodo",
    page: "https://unsplash.com/photos/GKR1tBkmW3M",
  },
  {
    id: "summit",
    label: "Summit",
    icon: Icon.Summit,
    src: summit,
    focus: "72%",
    by: "Samuel Zeller",
    page: "https://unsplash.com/photos/9RqA6tnT0gA",
  },
  {
    id: "cove",
    label: "Cove",
    icon: Icon.Cove,
    src: cove,
    focus: "58%",
    by: "Stefan Kunze",
    page: "https://unsplash.com/photos/1-C334jLxG0",
  },
  {
    id: "stars",
    label: "Stars",
    icon: Icon.Stars,
    src: stars,
    focus: "50%",
    by: "Greg Rakozy",
    page: "https://unsplash.com/photos/oMpAz-DN-9I",
  },
] as const;
