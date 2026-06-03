import monkeyIos from "@/assets/proto/monkey-ios.mp4.asset.json";
import monkeyIosPreview from "@/assets/proto/monkey-ios-preview.mp4.asset.json";
import monkeyIosPoster from "@/assets/proto/monkey-ios-poster.jpg.asset.json";
import monkeyAndroid from "@/assets/proto/monkey-android.mp4.asset.json";
import monkeyAndroidPreview from "@/assets/proto/monkey-android-preview.mp4.asset.json";
import monkeyAndroidPoster from "@/assets/proto/monkey-android-poster.jpg.asset.json";
import paytal from "@/assets/proto/paytal.mp4.asset.json";
import paytalPreview from "@/assets/proto/paytal-preview.mp4.asset.json";
import paytalPoster from "@/assets/proto/paytal-poster.jpg.asset.json";
import vibed from "@/assets/proto/vibed.mp4.asset.json";
import vibedPreview from "@/assets/proto/vibed-preview.mp4.asset.json";
import vibedPoster from "@/assets/proto/vibed-poster.jpg.asset.json";
import dijos from "@/assets/proto/dijos.mp4.asset.json";
import dijosPreview from "@/assets/proto/dijos-preview.mp4.asset.json";
import dijosPoster from "@/assets/proto/dijos-poster.jpg.asset.json";

export interface PrototypeVideo {
  full: string;
  preview: string;
  poster: string;
  label?: string;
}

export const monkeyPostVideos: PrototypeVideo[] = [
  { full: monkeyIos.url, preview: monkeyIosPreview.url, poster: monkeyIosPoster.url, label: "iOS version" },
  { full: monkeyAndroid.url, preview: monkeyAndroidPreview.url, poster: monkeyAndroidPoster.url, label: "Android version" },
];

// Prototype videos keyed by case study slug
export const prototypeBySlug: Record<string, PrototypeVideo> = {
  "paytal-fintech": { full: paytal.url, preview: paytalPreview.url, poster: paytalPoster.url },
  "vibed-eu": { full: vibed.url, preview: vibedPreview.url, poster: vibedPoster.url },
  "dijos-ordering": { full: dijos.url, preview: dijosPreview.url, poster: dijosPoster.url },
};
