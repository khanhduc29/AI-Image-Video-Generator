export interface VideoItem {
  id: string;
  name: string;
  url: string;
  createdAt: string;
}

export const mockVideos: VideoItem[] = [
  {
    id: "vid-1",
    name: "intro-koi.mp4",
    url: "https://www.w3schools.com/html/mov_bbb.mp4",
    createdAt: "2026-02-03 22:10",
  },
  {
    id: "vid-2",
    name: "coffee-ad.mp4",
    url: "https://www.w3schools.com/html/movie.mp4",
    createdAt: "2026-02-03 22:15",
  },
];
