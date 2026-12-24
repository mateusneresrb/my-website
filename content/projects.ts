import type { StaticImageData } from "next/image";
import byteChat from "@/assets/images/bytechat.jpg";
import chatgptStyle from "@/assets/images/chatgpt-style.jpg";
import cobybot from "@/assets/images/cobybot.png";
import futurium from "@/assets/images/futurium.png";
import game2048 from "@/assets/images/game-2048.jpg";
import pixpayview from "@/assets/images/pixpayview.png";
import searchApartments from "@/assets/images/searchapartments.jpg";
import stockManager from "@/assets/images/stockmanager.png";
import turo from "@/assets/images/turo.jpg";
import vibeDePet from "@/assets/images/vibe-de-pet.jpg";
import workSo from "@/assets/images/workso.jpg";
import type { Dictionary } from "./en";

export type ProjectKind = "products" | "automation" | "university";

export type Project = {
  id: keyof Dictionary["portfolio"]["projects"];
  name: string;
  kind: ProjectKind;
  tech: string;
  year: string;
  image: StaticImageData;
  color: string;
  tilt: "a" | "b" | "c";
  url?: string;
};

const github = "https://github.com/mateusneresrb";

export const projects: Project[] = [
  {
    id: "pixpayview",
    name: "PixPayView",
    kind: "products",
    tech: "Java, Spring, MySQL",
    year: "2023",
    image: pixpayview,
    color: "teal",
    tilt: "b",
    url: `${github}/pixpayview-backend`,
  },
  {
    id: "cobybot",
    name: "CobyBot",
    kind: "products",
    tech: "JavaScript, Express, AWS",
    year: "2023",
    image: cobybot,
    color: "forest",
    tilt: "c",
  },
  {
    id: "futurium",
    name: "Futurium",
    kind: "products",
    tech: "Java, Redis, Kubernetes",
    year: "2016 to 2023",
    image: futurium,
    color: "plum",
    tilt: "a",
  },
  {
    id: "chatgptStyle",
    name: "ChatGPT Style",
    kind: "products",
    tech: "JavaScript, CSS",
    year: "2023",
    image: chatgptStyle,
    color: "blue",
    tilt: "b",
    url: `${github}/chatgpt-style`,
  },
  {
    id: "turo",
    name: "Turo automation",
    kind: "automation",
    tech: "Java, Selenium",
    year: "2020",
    image: turo,
    color: "red",
    tilt: "c",
  },
  {
    id: "searchApartments",
    name: "SearchApartments",
    kind: "automation",
    tech: "Java, Selenium",
    year: "2020",
    image: searchApartments,
    color: "slate",
    tilt: "a",
    url: `${github}/SearchApartments`,
  },
  {
    id: "vibeDePet",
    name: "Vibe de Pet",
    kind: "products",
    tech: "Shopify, JavaScript, Sass",
    year: "2021",
    image: vibeDePet,
    color: "pink",
    tilt: "b",
  },
  {
    id: "stockManager",
    name: "StockManager",
    kind: "university",
    tech: "Java, Swing, MySQL",
    year: "2023",
    image: stockManager,
    color: "slate",
    tilt: "c",
    url: `${github}/stockmanager`,
  },
  {
    id: "byteChat",
    name: "ByteChat",
    kind: "university",
    tech: "Java, Swing",
    year: "2023",
    image: byteChat,
    color: "plum",
    tilt: "a",
    url: `${github}/bytechat`,
  },
  {
    id: "game2048",
    name: "2048",
    kind: "university",
    tech: "Java",
    year: "2022",
    image: game2048,
    color: "blue",
    tilt: "b",
    url: `${github}/Game_2048`,
  },
  {
    id: "workSo",
    name: "WorkSo",
    kind: "university",
    tech: "Java",
    year: "2022",
    image: workSo,
    color: "forest",
    tilt: "c",
    url: `${github}/WorkSo`,
  },
];
