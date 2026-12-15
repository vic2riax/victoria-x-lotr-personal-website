export type MapLabel = {
  id: string;
  href: string;
  src: string;
  alt: string;
  top: number;
  left: number;
  width: number;
};

export const mapLabels: MapLabel[] = [
  { id: "victoria", href: "/about", src: "/images/map/victoria.png", alt: "Victoria Xie", top: 69, left: 11, width: 12.31 },
  { id: "map-about", href: "/about", src: "/images/map/mapabout.png", alt: "A map about me...", top: 73.2, left: 12.93, width: 8.42 },
  { id: "coded", href: "/coded", src: "/images/map/coded.png", alt: "Coded", top: 43, left: 9.5, width: 13.86 },
  { id: "read", href: "/read", src: "/images/map/read.png", alt: "Read", top: 34.5, left: 37.5, width: 10.81 },
  { id: "wrote", href: "/wrote", src: "/images/map/wrote.png", alt: "Wrote", top: 28.5, left: 71, width: 14.1 },
  { id: "ate", href: "/ate", src: "/images/map/ate.png", alt: "Ate", top: 61, left: 76, width: 8.3 },
];