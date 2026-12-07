// Centralized Cloudinary CDN media URLs, synced with GET /api/media/website
export interface WebsiteVideo {
  url: string;
  poster: string;
}

export interface WebsiteImage {
  url: string;
}

export interface WebsiteMediaMap {
  videos: Record<string, WebsiteVideo>;
  images: Record<string, WebsiteImage>;
}

const FALLBACK_MEDIA: WebsiteMediaMap = {
  "videos": {
    "/about-page-video.mp4": {
      "url": "https://res.cloudinary.com/vyg9fbnh/video/upload/v1796628207/divine-wheel-of-fortune/website/videos/about-page-video.mp4",
      "poster": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628292/divine-wheel-of-fortune/website/placeholders/placeholder.webp"
    },
    "/contactvideo.mp4": {
      "url": "https://res.cloudinary.com/vyg9fbnh/video/upload/v1796628228/divine-wheel-of-fortune/website/videos/contactvideo.mp4",
      "poster": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628292/divine-wheel-of-fortune/website/placeholders/placeholder.webp"
    },
    "/herovideo.mp4": {
      "url": "https://res.cloudinary.com/vyg9fbnh/video/upload/v1796628242/divine-wheel-of-fortune/website/videos/herovideo.mp4",
      "poster": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628292/divine-wheel-of-fortune/website/placeholders/placeholder.webp"
    },
    "/about.mp4": {
      "url": "https://res.cloudinary.com/vyg9fbnh/video/upload/v1796628254/divine-wheel-of-fortune/website/videos/about.mp4",
      "poster": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628292/divine-wheel-of-fortune/website/placeholders/placeholder.webp"
    }
  },
  "images": {
    "/about-image.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628260/divine-wheel-of-fortune/website/images/about-image.webp"
    },
    "/logo.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628262/divine-wheel-of-fortune/website/branding/logo.webp"
    },
    "/momdad.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628264/divine-wheel-of-fortune/website/branding/momdad.webp"
    },
    "/images/akashic_records.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628265/divine-wheel-of-fortune/website/images/akashic_records.webp"
    },
    "/images/akashic_records_reading.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628267/divine-wheel-of-fortune/website/images/akashic_records_reading.webp"
    },
    "/images/astrology_consultation.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628268/divine-wheel-of-fortune/website/images/astrology_consultation.webp"
    },
    "/images/chakra_balancing.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628269/divine-wheel-of-fortune/website/images/chakra_balancing.webp"
    },
    "/images/cord_cutting_ritual.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628270/divine-wheel-of-fortune/website/images/cord_cutting_ritual.webp"
    },
    "/images/crystal_pendant_1789373309080.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628271/divine-wheel-of-fortune/website/images/crystal_pendant_1789373309080.webp"
    },
    "/images/dragon_reiki_guide.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628273/divine-wheel-of-fortune/website/images/dragon_reiki_guide.webp"
    },
    "/images/dragon_reiki_healing.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628274/divine-wheel-of-fortune/website/images/dragon_reiki_healing.webp"
    },
    "/images/featured_product_1.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628275/divine-wheel-of-fortune/website/images/featured_product_1.webp"
    },
    "/images/featured_product_2.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628276/divine-wheel-of-fortune/website/images/featured_product_2.webp"
    },
    "/images/featured_product_3.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628277/divine-wheel-of-fortune/website/images/featured_product_3.webp"
    },
    "/images/featured_product_4.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628278/divine-wheel-of-fortune/website/images/featured_product_4.webp"
    },
    "/images/gemstones_crystals.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628280/divine-wheel-of-fortune/website/images/gemstones_crystals.webp"
    },
    "/images/gold_vedic_ring_1789373324078.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628281/divine-wheel-of-fortune/website/images/gold_vedic_ring_1789373324078.webp"
    },
    "/images/janam_patri.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628282/divine-wheel-of-fortune/website/images/janam_patri.webp"
    },
    "/images/lama_fera.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628283/divine-wheel-of-fortune/website/images/lama_fera.webp"
    },
    "/images/mala.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628284/divine-wheel-of-fortune/website/images/mala.webp"
    },
    "/images/mediumship.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628285/divine-wheel-of-fortune/website/images/mediumship.webp"
    },
    "/images/mystic_astrology_bg_1789373287874.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628287/divine-wheel-of-fortune/website/images/mystic_astrology_bg_1789373287874.webp"
    },
    "/images/mystic_avatar_1789373377529.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628288/divine-wheel-of-fortune/website/images/mystic_avatar_1789373377529.webp"
    },
    "/images/numerology_reading.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628289/divine-wheel-of-fortune/website/images/numerology_reading.webp"
    },
    "/images/past_life_regression.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628291/divine-wheel-of-fortune/website/images/past_life_regression.webp"
    },
    "/images/placeholder.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628292/divine-wheel-of-fortune/website/placeholders/placeholder.webp"
    },
    "/images/power_coin.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628293/divine-wheel-of-fortune/website/images/power_coin.webp"
    },
    "/images/quartz_bracelet_1789373347411.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628294/divine-wheel-of-fortune/website/images/quartz_bracelet_1789373347411.webp"
    },
    "/images/reiki_healing.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628296/divine-wheel-of-fortune/website/images/reiki_healing.webp"
    },
    "/images/reiki_money_reiki.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628297/divine-wheel-of-fortune/website/images/reiki_money_reiki.webp"
    },
    "/images/rudraksha.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628298/divine-wheel-of-fortune/website/images/rudraksha.webp"
    },
    "/images/sacred_book.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628299/divine-wheel-of-fortune/website/images/sacred_book.webp"
    },
    "/images/tarot_card_reading.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628300/divine-wheel-of-fortune/website/images/tarot_card_reading.webp"
    },
    "/images/tarot_reading_1789373361016.png": {
      "url": "https://res.cloudinary.com/vyg9fbnh/image/upload/v1796628302/divine-wheel-of-fortune/website/images/tarot_reading_1789373361016.webp"
    }
  }
};

let cachedMedia: WebsiteMediaMap = FALLBACK_MEDIA;
let fetchPromise: Promise<WebsiteMediaMap> | null = null;

export function fetchWebsiteMedia(): Promise<WebsiteMediaMap> {
  return Promise.resolve(cachedMedia);
}

export function getWebsiteImage(localPath: string): string {
  return cachedMedia.images[localPath]?.url || FALLBACK_MEDIA.images[localPath]?.url || localPath;
}

export function getWebsiteVideo(localPath: string): WebsiteVideo {
  return cachedMedia.videos[localPath] || FALLBACK_MEDIA.videos[localPath] || { url: localPath, poster: '' };
}
