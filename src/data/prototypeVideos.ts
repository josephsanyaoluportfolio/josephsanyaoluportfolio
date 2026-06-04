export interface PrototypeVideo {
  full: string;
  preview: string;
  poster: string;
  label?: string;
}

const proto = (name: string) => `/proto/${name}`;

export const monkeyPostVideos: PrototypeVideo[] = [
  { full: proto("monkey-ios.mp4"), preview: proto("monkey-ios-preview.mp4"), poster: proto("monkey-ios-poster.jpg"), label: "iOS version" },
  { full: proto("monkey-android.mp4"), preview: proto("monkey-android-preview.mp4"), poster: proto("monkey-android-poster.jpg"), label: "Android version" },
];

// Prototype videos keyed by case study slug
export const prototypeBySlug: Record<string, PrototypeVideo> = {
  "paytal-fintech": { full: proto("paytal.mp4"), preview: proto("paytal-preview.mp4"), poster: proto("paytal-poster.jpg") },
  "vibed-eu": { full: proto("vibed.mp4"), preview: proto("vibed-preview.mp4"), poster: proto("vibed-poster.jpg") },
  "dijos-ordering": { full: proto("dijos.mp4"), preview: proto("dijos-preview.mp4"), poster: proto("dijos-poster.jpg") },
};
