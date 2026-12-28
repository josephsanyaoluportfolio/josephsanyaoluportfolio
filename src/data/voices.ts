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
  { name: "Adeshola Afolabi", role: "CEO / Founder · Senior Machine Learning Engineer, FastDoc", together: "2–4 years", profile: vowch("1512184f-fa20-4ffb-8a5f-f87e7626df70"), video: "/voices/voice-black.mp4", poster: "/voices/voice-black.jpg" },
  { name: "Ifeoluwa Adeoye", role: "Customer Relationship Entrepreneur · Small Business Owner / Client", together: "5 years", profile: vowch("cfe098a1-090f-47e6-9ca8-d728083446e0"), video: "/voices/voice-ifeoluwa.mp4", poster: "/voices/voice-ifeoluwa.jpg", quote: "Hi. So I've worked with Joseph Sanyaolu, and I can say that he is very, very passionate about his work. Timely delivery, very detailed, you know, it's that attention to detail with every aspect, and it just shows that this is somebody that knows what he's doing. This is somebody that is proud of what he's doing and is confident of what he does. So his work is great. It's very good. So yeah, I think that's pretty much it. I mean, keeps to time and ensures that you get your work. Yeah, I mean, he takes corrections. You want him to adjust something, he does that. He's particular about ensuring that, you know, his customers are well satisfied and are happy with his work. So yeah, he's a great guy. Thank you." },
  { name: "Abiodun Adebimpe", role: "Manager · Head, Global Securities Solutions, Broader Africa", together: "6+ years", profile: vowch("c5e4a756-07cd-4e4d-ae45-cb66c79a3daf"), video: "/voices/voice-abiodun.mp4", poster: "/voices/voice-abiodun.jpg", quote: "Joseph Sanyaolu is a great young man, highly talented, a good team player. He's one of my mentees, and I can vouch for him any day. He's got great work ethics. He's someone that you can trust to deliver on results. He's also very focused. He's a great communicator and a good team player. Anywhere Joseph works, you'll find him putting in his best. He's always ready to stretch and go above the call of duty just to ensure that he delivers value to the organization. He's a great talent to have in any team, and I would highly recommend him to any role that you may want to consider him for. He's multi-talented and he's such a versatile young man that you would like to have in your team." },
  { name: "Alli Mustapha Afolabi", role: "Coworker / Peer at Sujimoto", together: "5+ years", profile: vowch("b056f21d-f7be-4775-83ce-2d2e6980821f"), video: "/voices/voice-shirt.mp4", poster: "/voices/voice-shirt.jpg", quote: "And I've known Joseph for over five years, and Joseph to me has been a very good colleague. He's very creative. He's a great team player. He loves to work with people. He loves to work on different ideas. And he's someone that likes to execute briefs the way he feels it should work and also the way it should be. He's someone that takes a brief for the next step and is very passionate about satisfying the end users of the product. He doesn't want to just do things on the basis of, \"Yeah, I want to fulfill my wishes as a creative.\" But he thinks about the consumer whenever he's doing his stuff. He's extremely creative. He thinks outside the box and he enjoys doing what he does. Yeah, so that's very, very, very good because, you know, a lot of colleagues do not enjoy what they do. But for Joseph, he enjoys UI/UX, he enjoys creating, and he enjoys being creative." },
  { name: "Tolatrend Atelier", role: "Client · CRM dashboard, website and automation", photo: tolatrend, quote: "Working with Joseph has been a great experience. He's creative, thoughtful and understands how to turn ideas into meaningful digital experiences. What I particularly appreciate is his attention to detail, proactive approach and willingness to go beyond expectations to get things right. He doesn't just design for aesthetics; he thinks about the people using the product. I'd gladly recommend him to anyone looking for a dedicated and talented product designer." },
  { name: "Kalil Sylla", role: "CEO & Founder, Yelen", photo: kalil, quote: "Having worked with Joseph closely, I can confidently say he brings a combination of professionalism, and creativity in every task. I have no doubt that he would be a valuable asset to any team or project." },
];
