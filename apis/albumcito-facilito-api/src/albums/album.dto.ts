export interface Album {
  id: number;
  title: string;
  description?: string;
  likeCount?: number;
}

export interface Sticker {
  id: number;
  albumId: number;
  number: number;
  imageUrl?: string;
  likeCount?: number;
}
