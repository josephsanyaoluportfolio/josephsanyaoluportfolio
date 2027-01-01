import n8nEscalate from "@/assets/jooi/n8n-escalate.webp";
import n8nReply from "@/assets/jooi/n8n-reply.webp";
import callIncoming from "@/assets/jooi/call-incoming.webp";
import callLive from "@/assets/jooi/call-live.webp";
import deskCall from "@/assets/jooi/desk-call.webp";
import deskOverview from "@/assets/jooi/desk-overview.webp";
import patientChat from "@/assets/jooi/patient-chat.webp";
import type { Screen } from "@/components/jooi/PhoneFrame";

export const jooiTldr: [string, string][] = [
  ["Product", "An AI dental receptionist with a patient chat and a reception desk in one web app."],
  ["Project", "My own idea, taken from concept to a working product and an n8n automation."],
  ["My role", "Everything: idea, research, strategy, UX and UI, build, testing and automation."],
  ["Problem", "Routine enquiries wait on busy reception teams, and automated chat often leaves no clear way to a person."],
  ["Outcome", "Designed, built and tested an AI-powered dental receptionist with automated conversation, n8n workflows, human handoff and chat-to-call. It has just launched and has not yet been tested widely by clinics."],
];

export const contribution: [string, string][] = [
  ["Product ideation", "I originated the idea, identified the opportunity and set the direction."],
  ["Research and discovery", "I explored the problem, the user needs and how patient and clinic workflows meet."],
  ["Product strategy", "I set the vision, the user groups, the objectives and the core features."],
  ["UX and experience design", "I mapped journeys and structured the experience for patients, receptionists and administrators."],
  ["UI and product design", "I designed the patient chat, clinic dashboard, handoff, call states and supporting states."],
  ["Product development", "I built the working application and connected its functionality."],
  ["Testing and iteration", "I tested conversations, their reflection on the clinic side, handoff and calls."],
  ["AI automation", "I built n8n workflows for messages, AI replies, decisions and notifications."],
];

export const problems = [
  "Enquiries wait for someone to be free to answer.",
  "Reception repeats the same administrative answers.",
  "Enquiries are missed or poorly tracked.",
  "Follow-ups happen inconsistently.",
  "Chat, phone and front desk don't share context.",
  "Moving from an automated reply to a person is awkward.",
  "Clinics have limited sight of open conversations and requests.",
];

export const hypotheses = [
  "If routine questions are answered at once, reception has more time for people who need judgement.",
  "Patients will accept an AI first reply when asking for a person is always possible.",
  "A handoff works when the receptionist can read the whole conversation before replying.",
];

export const users: { name: string; needs: string; friction: string; response: string }[] = [
  {
    name: "Patient",
    needs: "A quick, plain answer about services, hours or an appointment, and a person when it matters.",
    friction: "Waiting, repeating themselves and not knowing if anyone has seen the message.",
    response: "Quick questions, an optional name, visible status messages, a receptionist who joins the same chat and an internet call.",
  },
  {
    name: "Dental receptionist",
    needs: "To see who is waiting, take over with context, reply or call, and record what was agreed.",
    friction: "Switching between tools and picking up a conversation without its history.",
    response: "An overview with pending responses, one inbox, call controls, call notes and booking during the call.",
  },
  {
    name: "Clinic administrator",
    needs: "Sight of enquiries, appointment requests and staff response.",
    friction: "No single picture of what is open.",
    response: "Counts for enquiries, active conversations, pending responses and requests to confirm, with settings in one place.",
  },
];

export const journeys: { title: string; steps: string[]; note?: string }[] = [
  {
    title: "Patient AI conversation",
    steps: ["Patient opens Jooi AI", "Starts a conversation", "Asks a question", "AI reads the intent", "Clinic information is retrieved", "A reply is written", "The chat updates"],
  },
  {
    title: "Human handoff",
    steps: ["Patient asks for a person", "A handoff request is created", "Reception is notified", "Receptionist accepts", "AI pauses", "Receptionist takes over"],
  },
  {
    title: "Call request to live call",
    steps: ["A call is asked for or offered", "Reception is notified", "Request is accepted", "The other side is told", "Call rings", "Accept and start talking"],
    note: "Accepting a request is not the same as being on a call. The call is live only once the ringing side picks up, which is why the interface keeps them as separate states.",
  },
  {
    title: "Receptionist desk",
    steps: ["Open the dashboard", "Review conversations", "See pending requests", "Accept one", "Read the context", "Reply or call"],
  },
  {
    title: "Appointment request",
    steps: ["Patient wants to book", "Options are offered", "Patient chooses", "Request reaches the clinic", "Reception confirms"],
    note: "Reception can also book a service, date and time during a call.",
  },
];

export const designDecisions: [string, string][] = [
  ["Two sides, one app", "Patient experience, receptionist dashboard and side by side sit on one switch, so cause and effect can be seen together."],
  ["Start with little", "A name is optional and common questions are one tap, so nobody has to register to ask about opening hours."],
  ["Say who is speaking", "Replies are labelled AI, and the header changes when a receptionist is with you."],
  ["Narrate the handoff", "Short system lines confirm the request, the receptionist joining and a call starting."],
  ["Queue first for reception", "Pending human responses are the one highlighted figure, so the urgent item is seen first."],
  ["Calls stay out of the way", "A call can be minimised to a bar, so the receptionist keeps reading and booking."],
  ["Consent in the moment", "The patient sees the recording choice before accepting, and both sides see that recording is on."],
  ["Phone first, desk ready", "On phones the dashboard uses bottom navigation; on wider screens it becomes a side rail beside the chat."],
  ["Accessible controls", "Icon buttons carry text labels on the call screens, states use words as well as colour, and touch targets are large."],
];

export const humanAi = [
  "Understand what the patient is asking before answering.",
  "Answer from clinic knowledge, with recent messages for context.",
  "Keep the tone natural and short.",
  "Ask or hand over when an enquiry is unclear.",
  "Bring in a person when asked, or when the question needs one.",
  "Keep the history so nobody starts again.",
  "Stop the AI replying once a receptionist has the conversation.",
  "Never diagnose, prescribe or make clinical decisions.",
];

export const workflows: { name: string; trigger: string; input: string; processing: string; decisions: string; output: string; result: string }[] = [
  {
    name: "Receive and draft reply",
    trigger: "Chat webhook (POST)",
    input: "The patient's message and conversation",
    processing: "Validate, load the conversation and patient, save the message, fetch clinic knowledge and recent messages, build the prompt, call an OpenAI model with a structured reply format.",
    decisions: "Is the request valid? Does the conversation exist? Is AI paused for this chat?",
    output: "A reply, or a clear response for a bad request, a missing conversation or a paused AI.",
    result: "The patient gets an answer, and the AI stays quiet when a person has taken over.",
  },
  {
    name: "Escalate to receptionist",
    trigger: "Route Action: human handoff",
    input: "The conversation that needs a person",
    processing: "Check for an open handoff and for receptionists, create the request, pause the conversation, save a message and email reception.",
    decisions: "Is a handoff already open? Is a receptionist available?",
    output: "Handoff pending, duplicate, or no receptionist (logged, and the clinic is emailed).",
    result: "One request per conversation, and no silent dead end when nobody is available.",
  },
  {
    name: "Honour opt-out",
    trigger: "Route Action: opt-out",
    input: "A patient asking not to be contacted",
    processing: "Mark the conversation, record the patient's choice and save a message.",
    decisions: "Chosen by the routing rules.",
    output: "An opt-out confirmation.",
    result: "The choice is stored against the patient, not only the chat.",
  },
  {
    name: "Receptionist decision and calls",
    trigger: "Handoff decision, call request, call decision and call status webhooks (POST)",
    input: "A receptionist's decision or a change in a call",
    processing: "A receptionist-decision branch and call entry points are on the canvas; their steps are only partly visible in these captures.",
    decisions: "Not shown in full.",
    output: "Not shown in full.",
    result: "Documented here only as far as the screenshots show.",
  },
];

export const n8nShots = [
  {
    src: n8nReply,
    title: "Receive and draft reply",
    caption: "Incoming webhooks, validation, state checks, the paused-AI guard, clinic knowledge and the model call.",
  },
  {
    src: n8nEscalate,
    title: "Escalate to receptionist, and honour opt-out",
    caption: "Routing, the duplicate-handoff guard, the availability check, Supabase updates and Gmail notices.",
  },
];

export const testing: { scenario: string; expected: string; observed: string; status: "Observed" | "Partly observed" | "To verify" }[] = [
  { scenario: "Start a conversation", expected: "Jooi greets the patient and says how it can help", observed: "Greeting by name, listing services, hours, appointments and a team member", status: "Observed" },
  { scenario: "AI answers questions", expected: "Replies use clinic information", observed: "Greeting captured; answers to follow-up questions are not in these captures", status: "To verify" },
  { scenario: "Message appears at the clinic", expected: "The conversation shows on the dashboard", observed: "Conversation listed, enquiry and active counts at 1", status: "Observed" },
  { scenario: "Live updates", expected: "Both sides update without reloading", observed: "New-message banner and counters on the desk; speed not measured", status: "Partly observed" },
  { scenario: "Ask for a person", expected: "Request is acknowledged and reception told", observed: "Request received message and a pending human response", status: "Observed" },
  { scenario: "Receptionist accepts", expected: "Patient is told someone has joined", observed: "Joined message and header change", status: "Observed" },
  { scenario: "Human takeover", expected: "AI stops; the person replies", observed: "Marked With reception; the AI pause itself is not visible in a capture", status: "Partly observed" },
  { scenario: "Internet call", expected: "Ring, accept, talk and end", observed: "Incoming call with consent, then a running timer on both sides", status: "Observed" },
  { scenario: "Appointments", expected: "A request or booking reaches the clinic", observed: "Request button and booking form present; a finished booking is not captured", status: "To verify" },
  { scenario: "n8n automation", expected: "Each branch runs and responds", observed: "Workflows built; run results are not captured", status: "To verify" },
  { scenario: "Different networks and devices", expected: "Calls connect reliably", observed: "Not yet documented; needs wider testing", status: "To verify" },
];

export const challenges: [string, string][] = [
  ["Automation and people", "The AI should carry routine work without becoming a wall. The way out to a person has to be obvious."],
  ["Natural conversation", "A helpful reply is short, grounded in clinic information and honest about what it can't do."],
  ["Keeping context", "A receptionist joining late needs the same history the patient sees."],
  ["Handoff states", "Requested, accepted, joined, ringing and on call are different moments and each needs its own words."],
  ["Real time and back end", "A screen that looks live has to agree with what is stored, on both sides."],
  ["Coordinating automation", "Duplicate requests, nobody available and a paused AI are the cases that break a happy path, so each got its own branch."],
  ["Reply versus workflow", "A model writes a sentence. A workflow decides whether it should be written, what gets saved and who is told."],
];

export const future = [
  "Testing with real dental clinic teams and patients",
  "Production-grade telephony beyond internet calls",
  "Scheduling connected to real clinic calendars",
  "Finishing and activating the automation end to end",
  "Analytics on enquiries, response times and handoffs",
  "Roles, sign-in and data protection review for clinic use",
];

const navy = "#10233f";
const mint = "#e3f2f0";

export const callScreens: Screen[] = [
  { src: callIncoming, alt: "Phone showing an incoming call from Lumen Dental reception with a recording consent checkbox", step: "The clinic is calling", caption: "The patient sees who is calling, chooses whether the call may be recorded, then declines or accepts.", top: navy, dark: true },
  { src: callLive, alt: "Phone showing a live call with timer, recording badge, mute, speaker, minimise and end call", step: "Call picked", caption: "Timer running, recording state visible, and large labelled controls.", top: navy, dark: true },
];

export const deskScreens: Screen[] = [
  { src: deskCall, alt: "Receptionist call panel with script, call notes and booking form", step: "Receptionist: on the call", caption: "A recording script, call notes and booking without leaving the call.", top: mint },
  { src: deskOverview, alt: "Receptionist overview with enquiry counts, recent conversations and a minimised call bar", step: "Receptionist: desk view", caption: "The call shrinks to a bar so the queue stays in view.", top: mint },
  { src: patientChat, alt: "Patient chat showing the AI greeting, a request for a receptionist and an active call bar", step: "Patient: chat and call", caption: "From AI greeting to receptionist to call, in one thread.", top: "#ffffff" },
];
