export type Artwork = {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
  shape: "portrait" | "landscape";
  description: string;
  order: number;
};
