export type Category = {
  id: string;
  name: string;
  description?: string;
  isActive?: boolean;
  created?: string;
  modified?: string;
};

export type InstagramReel = {
  id: string;
  code: string;
  videoUrl: string;
  thumbnailUrl: string;
  postName: string;
  duration: number;
  takenAt: string;
  likes: number;
  comments: number;
  views: number;
  username: string;
  hashtags?: string[];
};

export type InstagramPost = {
  id: string;
  code: string;
  mediaType: "image" | "carousel" | "video";
  imageUrl: string;
  thumbnailUrl: string;
  postName: string;
  takenAt: string;
  likes: number;
  comments: number;
  username: string;
  carouselMedia?: {
    id: string;
    imageUrl: string;
    thumbnailUrl: string;
    isVideo: boolean;
  }[];
  hashtags?: string[];
};
