export interface Album {
  id: number;
  title: string;
  description?: string;
}

export interface Sticker {
  id: number;
  albumId: number;
  number: number;
  imageUrl?: string;
}
