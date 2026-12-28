import tolatrend from "@/assets/voices/tolatrend.jpg";
import kalil from "@/assets/voices/kalil.jpg";

export interface Voice {
  name: string;
  role: string;
  together?: string;
  profile?: string;
  /** Video recommendations */
  video?: string;
  poster?: string;
  /** Photo recommendations */
  photo?: string;
  /** Written words, or the video transcript. Leave empty until confirmed. */
  quote?: string;
}

const vowch = (id: string) => `https://app.vowchedme.com/u/${id}`;

export const voices: Voice[] = [
  { name: "Adeshola Afolabi", role: "CEO / Founder · Senior Machine Learning Engineer, FastDoc", together: "2–4 years", profile: vowch("1512184f-fa20-4ffb-8a5f-f87e7626df70"), video: "/voices/voice-shirt.mp4", poster: "/voices/voice-shirt.jpg" },
  { name: "Ifeoluwa Adeoye", role: "Customer Relationship Entrepreneur · Small Business Owner / Client", together: "5 years", profile: vowch("cfe098a1-090f-47e6-9ca8-d728083446e0"), video: "/voices/voice-ifeoluwa.mp4", poster: "/voices/voice-ifeoluwa.jpg" },
  { name: "Abiodun Adebimpe", role: "Manager · Head, Global Securities Solutions, Broader Africa", together: "6+ years", profile: vowch("c5e4a756-07cd-4e4d-ae45-cb66c79a3daf"), video: "/voices/voice-abiodun.mp4", poster: "/voices/voice-abiodun.jpg" },
  { name: "Alli Mustapha Afolabi", role: "Coworker / Peer at Sujimoto", together: "5+ years", profile: vowch("b056f21d-f7be-4775-83ce-2d2e6980821f"), video: "/voices/voice-black.mp4", poster: "/voices/voice-black.jpg" },
  { name: "Tolatrend Atelier", role: "Client · CRM dashboard, website and automation", photo: tolatrend, quote: "Working with Joseph has been a great experience. He's creative, thoughtful and understands how to turn ideas into meaningful digital experiences. What I particularly appreciate is his attention to detail, proactive approach and willingness to go beyond expectations to get things right. He doesn't just design for aesthetics; he thinks about the people using the product. I'd gladly recommend him to anyone looking for a dedicated and talented product designer." },
  { name: "Kalil Sylla", role: "CEO & Founder, Yelen", photo: kalil, quote: "Having worked with Joseph closely, I can confidently say he brings a combination of professionalism, and creativity in every task. I have no doubt that he would be a valuable asset to any team or project." },
];
