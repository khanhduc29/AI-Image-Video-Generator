export interface ImageItem {
  id: string;
  name: string;
  url: string;
  createdAt: string;
}

export const mockImages: ImageItem[] = [
  {
    id: "img-1",
    name: "koi-coffee-01.png",
    url: "https://picsum.photos/500/300",
    createdAt: "2026-02-03 21:10",
  },
  {
    id: "img-2",
    name: "koi-coffee-02.png",
    url: "https://picsum.photos/600/400",
    createdAt: "2026-02-03 21:15",
  },
];
