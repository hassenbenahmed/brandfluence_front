import apiClient from "./api_client";

// ============================================
// INSTAGRAM REELS API
// ============================================

// Types for Instagram Reels API Response
export interface InstagramReelItem {
  id: string;
  code: string;
  caption: {
    text: string;
    created_at: number;
  } | null;
  video_url: string;
  thumbnail_url: string;
  video_duration: number;
  taken_at: number;
  taken_at_date: string;
  like_count: number;
  comment_count: number;
  play_count: number;
  user: {
    id: string;
    username: string;
    full_name: string;
    profile_pic_url: string;
  };
  clips_metadata?: {
    audio_type?: string;
    original_sound_info?: any;
    music_info?: any;
  };
}

export interface InstagramReelsResponse {
  data: {
    count: number;
    items: InstagramReelItem[];
  };
}

export interface SimplifiedReel {
  id: string;
  code: string;
  videoUrl: string;
  thumbnailUrl: string;
  postName: string; // Caption text
  duration: number;
  takenAt: string;
  likes: number;
  comments: number;
  views: number;
  username: string;
}

/**
 * Fetch Instagram reels for a given username, user ID, or profile URL
 * @param usernameOrIdOrUrl - Instagram username, user ID, or profile URL
 * @returns Promise<InstagramReelsResponse>
 */
export async function fetchInstagramReels(
  usernameOrIdOrUrl: string
): Promise<InstagramReelsResponse> {
  try {
    const response = await apiClient.get<InstagramReelsResponse>(
      `/reels?username_or_id_or_url=${usernameOrIdOrUrl}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching Instagram reels:", error);
    throw new Error("Failed to fetch Instagram reels");
  }
}

/**
 * Simplify reels data for easier consumption
 * @param reelsResponse - Raw Instagram reels response
 * @returns Array of simplified reel objects
 */
export function simplifyReelsData(
  reelsResponse: InstagramReelsResponse
): SimplifiedReel[] {
  return reelsResponse.data.items.map((reel) => ({
    id: reel.id,
    code: reel.code,
    videoUrl: reel.video_url,
    thumbnailUrl: reel.thumbnail_url,
    postName: reel.caption?.text || "No caption",
    duration: reel.video_duration,
    takenAt: reel.taken_at_date,
    likes: reel.like_count,
    comments: reel.comment_count,
    views: reel.play_count || 0,
    username: reel.user.username,
  }));
}

/**
 * Get the top N reels by engagement (likes + comments)
 * @param reels - Array of simplified reels
 * @param topN - Number of top reels to return
 * @returns Array of top performing reels
 */
export function getTopReelsByEngagement(
  reels: SimplifiedReel[],
  topN: number = 3
): SimplifiedReel[] {
  return reels
    .sort((a, b) => b.likes + b.comments - (a.likes + a.comments))
    .slice(0, topN);
}

/**
 * Extract hashtags from reel caption
 * @param caption - Reel caption text
 * @returns Array of hashtags
 */
export function extractHashtags(caption: string): string[] {
  const hashtagRegex = /#[\w\u00C0-\u017F]+/g;
  const matches = caption.match(hashtagRegex);
  return matches ? matches.map((tag) => tag.substring(1)) : [];
}

// ============================================
// INSTAGRAM POSTS API
// ============================================

// Types for Instagram Posts API Response
export interface InstagramCarouselMedia {
  id: string;
  image_versions: {
    items: Array<{
      url: string;
      width: number;
      height: number;
    }>;
  };
  is_video: boolean;
  thumbnail_url: string;
}

export interface InstagramPostItem {
  id: string;
  code: string;
  caption: {
    text: string;
    created_at: number;
    hashtags: string[];
  } | null;
  image_versions: {
    items: Array<{
      url: string;
      width: number;
      height: number;
    }>;
  };
  thumbnail_url: string;
  media_type: number; // 1 = image, 2 = video, 8 = carousel
  media_format: string;
  carousel_media?: InstagramCarouselMedia[];
  carousel_media_count?: number;
  taken_at: number;
  taken_at_date: string;
  like_count: number;
  comment_count: number;
  user: {
    id: string;
    username: string;
    full_name: string;
    profile_pic_url: string;
  };
}

export interface InstagramPostsResponse {
  data: {
    count: number;
    items: InstagramPostItem[];
  };
}

export interface SimplifiedPost {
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
}

/**
 * Fetch Instagram posts for a given username, user ID, or profile URL
 * @param usernameOrIdOrUrl - Instagram username, user ID, or profile URL
 * @returns Promise<InstagramPostsResponse>
 */
export async function fetchInstagramPosts(
  usernameOrIdOrUrl: string
): Promise<InstagramPostsResponse> {
  try {
    const response = await apiClient.get<InstagramPostsResponse>(
      `/posts?username_or_id_or_url=${usernameOrIdOrUrl}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching Instagram posts:", error);
    throw new Error("Failed to fetch Instagram posts");
  }
}

/**
 * Simplify posts data for easier consumption
 * @param postsResponse - Raw Instagram posts response
 * @returns Array of simplified post objects
 */
export function simplifyPostsData(
  postsResponse: InstagramPostsResponse
): SimplifiedPost[] {
  return postsResponse.data.items.map((post) => {
    // Determine media type
    let mediaType: "image" | "carousel" | "video" = "image";
    if (post.media_type === 8 || post.media_format === "album") {
      mediaType = "carousel";
    } else if (post.media_type === 2) {
      mediaType = "video";
    }

    // Get best quality image URL
    const imageUrl =
      post.image_versions?.items[0]?.url || post.thumbnail_url || "";

    // Process carousel media if exists
    const carouselMedia = post.carousel_media?.map((item) => ({
      id: item.id,
      imageUrl: item.image_versions?.items[0]?.url || item.thumbnail_url,
      thumbnailUrl: item.thumbnail_url,
      isVideo: item.is_video,
    }));

    return {
      id: post.id,
      code: post.code,
      mediaType,
      imageUrl,
      thumbnailUrl: post.thumbnail_url,
      postName: post.caption?.text || "No caption",
      takenAt: post.taken_at_date,
      likes: post.like_count,
      comments: post.comment_count,
      username: post.user.username,
      carouselMedia,
      hashtags: post.caption?.hashtags || [],
    };
  });
}

/**
 * Get the top N posts by engagement (likes + comments)
 * @param posts - Array of simplified posts
 * @param topN - Number of top posts to return
 * @returns Array of top performing posts
 */
export function getTopPostsByEngagement(
  posts: SimplifiedPost[],
  topN: number = 6
): SimplifiedPost[] {
  return posts
    .sort((a, b) => b.likes + b.comments - (a.likes + a.comments))
    .slice(0, topN);
}
