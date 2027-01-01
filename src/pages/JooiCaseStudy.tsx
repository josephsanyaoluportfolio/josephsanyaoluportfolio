import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowDown, Lightbulb, BookOpen, UserCheck, Search, Users, Route, LayoutDashboard, HeartHandshake, Workflow, Network, Smartphone, ClipboardCheck, Puzzle, TrendingUp, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import CaseStudyNav from "@/components/CaseStudyNav";
import { Section, Paragraphs, Tiles, Rows, Rise } from "@/components/CaseSections";
import AmbientBackground from "@/components/AmbientBackground";
import ImageLightbox from "@/components/ImageLightbox";
import LiveDemo from "@/components/jooi/LiveDemo";
import PhoneFrame from "@/components/jooi/PhoneFrame";
import { Flow, Architecture } from "@/components/jooi/Diagrams";
import { getAllProjects } from "@/data/projects";
import * as J from "@/data/jooi";
import cover from "@/assets/jooi/cover.webp";

const sections = [
  { id: "jooi-idea", label: "The Idea" },
  { id: "jooi-overview", label: "Overview" },
  { id: "jooi-role", label: "My Ownership" },
  { id: "jooi-research", label: "Problems" },
  { id: "jooi-users", label: "Users" },
  { id: "jooi-journeys", label: "Journeys" },
  { id: "jooi-design", label: "Design Decisions" },
  { id: "jooi-ai", label: "Human-centred AI" },
  { id: "jooi-screens", label: "Calls & Chats" },
  { id: "jooi-automation", label: "Automation" },
  { id: "jooi-build", label: "Architecture" },
  { id: "jooi-testing", label: "Testing" },
  { id: "jooi-learnings", label: "Challenges" },
  { id: "jooi-outcome", label: "Where It Stands" },
  { id: "jooi-next", label: "What's Next" },
];
const num = (id: string) => sections.findIndex((s) => s.id === id) + 1;

const Label = ({ children, warm }: { children: React.ReactNode; warm?: boolean }) => (
  <h3 className={`mb-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] ${warm ? "text-warm" : "text-muted-foreground"}`}>{children}</h3>
);

const Pairs = ({ items }: { items: [string, string][] }) => (
  <dl className="grid gap-3 sm:grid-cols-2">
    {items.map(([term, text], i) => (
      <div key={term} className={`rounded-2xl border border-border bg-card p-5 transition-shadow duration-300 hover:shadow-lg ${items.length % 2 && i === items.length - 1 ? "sm:col-span-2" : ""}`}>
        <dt className="font-serif text-lg font-semibold text-foreground">{term}</dt>
        <dd className="mt-1.5 font-sans text-sm leading-relaxed text-muted-foreground">{text}</dd>
      </div>
    ))}
  </dl>
);

const statusStyle = {
  Observed: "bg-[#0b7a75]/10 text-[#075e5a]",
  "Partly observed": "bg-warm/10 text-warm",
  "To verify": "bg-muted text-muted-foreground",
};

const JooiCaseStudy = () => {
  const [full, setFull] = useState(true);
  const [shot, setShot] = useState<number | null>(null);
  const all = getAllProjects();
  const at = all.findIndex((p) => p.slug === "jooi-ai");
  const prev = all[(at - 1 + all.length) % all.length];
  const next = all[(at + 1) % all.length];

  const toDemo = () => document.getElementById("jooi-demo")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <main className="relative overflow-clip" style={{ background: "linear-gradient(180deg, #FCFEFD 0%, #F4FAF9 30%, #EAF5F3 70%, #FCFEFD 100%)" }}>
      <AmbientBackground glows={[
        { color: "#0b7a75", opacity: 0.03, size: "1200px", blur: "260px", position: { top: "8%", right: "-280px" } },
        { color: "#0b7a75", opacity: 0.04, size: "1300px", blur: "280px", position: { top: "45%", left: "-320px" } },
      ]} />
      <div className="jooi-layer relative z-10">
        <div className="mx-auto max-w-4xl px-6 pt-12 md:pt-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Link to="/work" className="mb-8 inline-flex items-center gap-2 font-sans text-sm text-muted-foreground transition-colors hover:text-link">
              <ArrowLeft size={14} /> Back to Work
            </Link>
            <div className="mb-4 flex flex-wrap gap-2">
              {["AI & Automation", "SaaS", "B2C / B2B2C"].map((c) => <Badge key={c} variant="secondary" className="rounded-full font-sans text-xs">{c}</Badge>)}
            </div>
            <h1 className="mb-5 font-serif text-4xl font-semibold leading-tight text-foreground md:text-5xl lg:text-6xl">Jooi AI</h1>
            <p className="max-w-2xl font-sans text-lg italic leading-relaxed text-muted-foreground md:text-xl">
              An AI-powered dental receptionist that answers everyday enquiries and knows when to bring in a person.
            </p>
            <div className="my-8 border-t border-border" />
            <dl className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[["Role", "Product Designer & Builder"], ["Type", "Independent product"], ["Platform", "Responsive web app"], ["Stage", "Launched, early testing"]].map(([t, v]) => (
                <div key={t}>
                  <dt className="font-sans text-xs text-muted-foreground">{t}</dt>
                  <dd className="font-sans text-sm font-medium text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mb-10 flex flex-wrap items-center justify-between gap-3">
              <Button type="button" onClick={toDemo} className="gap-2 rounded-full font-sans">Try the live demo <ArrowDown size={15} /></Button>
              <div role="group" aria-label="Case study detail level" className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/60 p-1">
                <Button type="button" size="sm" variant={full ? "default" : "ghost"} aria-pressed={full} onClick={() => setFull(true)} className="h-8 px-4">Detailed</Button>
                <Button type="button" size="sm" variant={!full ? "default" : "ghost"} aria-pressed={!full} onClick={() => setFull(false)} className="h-8 px-4">TL;DR</Button>
              </div>
            </div>
          </motion.div>
        </div>

        <figure className="mx-auto max-w-6xl px-4 sm:px-6">
          <img src={cover} alt="Jooi AI side by side: the patient chat and the receptionist overview" className="h-auto w-full rounded-2xl border border-border shadow-xl" />
          <figcaption className="mt-3 text-center font-sans text-xs text-muted-foreground">Patient chat and reception desk, side by side.</figcaption>
        </figure>

        <div id="jooi-demo" className="mx-auto max-w-6xl scroll-mt-24 px-3 pt-12 sm:px-6">
          <LiveDemo />
        </div>

        <div className="mx-auto max-w-6xl px-6 pt-6 lg:grid lg:grid-cols-[13rem_minmax(0,48rem)] lg:justify-center lg:gap-14">
          {full ? <CaseStudyNav sections={sections} /> : <div />}
          <div className="min-w-0 divide-y divide-border">
            <Rise className="py-10">
              <div className="rounded-3xl border border-border bg-card p-6 transition-shadow duration-300 hover:shadow-lg md:p-8">
                <p className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-warm">TL;DR</p>
                <dl className="divide-y divide-border">
                  {J.jooiTldr.map(([term, text]) => (
                    <div key={term} className="grid gap-1 py-3 sm:grid-cols-[7rem_1fr] sm:gap-4">
                      <dt className="font-sans text-xs font-semibold text-muted-foreground">{term}</dt>
                      <dd className="font-sans text-[15px] leading-relaxed text-foreground">{text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Rise>

            {full && (
              <>
                <Section id="jooi-idea" icon={Lightbulb} title="The Idea" index={num("jooi-idea")}>
                  <Paragraphs lead items={[
                    "Jooi AI is my own idea. I saw an opportunity to improve how dental clinics communicate with patients and handle everyday administration.",
                    "A clinic's front desk deals with the same questions, appointment requests and follow-ups again and again, while some patients need to speak with a real person now. I wanted AI to take the routine work without removing the human from the experience.",
                  ]} />
                  <blockquote className="my-7 border-l-2 border-foreground pl-5 font-serif text-xl leading-relaxed text-foreground md:text-2xl">
                    How might we create an AI-powered dental receptionist that can handle everyday patient communication intelligently while recognising when a patient needs real human assistance?
                  </blockquote>
                  <Paragraphs items={["That question shaped what I brought together: AI conversations, real-time messaging, handoff to a receptionist, calls, appointment requests, a clinic desk to manage it all, and automation behind it. I originated the concept and set its direction independently."]} />
                </Section>

                <Section id="jooi-overview" icon={BookOpen} title="Product Overview" index={num("jooi-overview")}>
                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="rounded-2xl border border-border bg-card p-6">
                      <Label>For patients</Label>
                      <Paragraphs items={["Ask questions, request an appointment, ask for a person, and take an internet call from the same chat."]} />
                    </div>
                    <div className="rounded-2xl border border-foreground/15 bg-card p-6 shadow-sm">
                      <Label warm>For the clinic</Label>
                      <Paragraphs items={["Watch conversations, receive requests, take over, call, take notes and manage appointment requests."]} />
                    </div>
                  </div>
                </Section>

                <Section id="jooi-role" icon={UserCheck} title="My End-to-End Ownership" index={num("jooi-role")}>
                  <p className="mb-6 font-serif text-xl leading-relaxed text-foreground">
                    I came up with the idea, explored the problem, defined the product, designed it, built it, tested it and created the automation. One connected journey, done independently.
                  </p>
                  <Rows items={J.contribution.map((c) => c[0])} notes={J.contribution.map((c) => c[1])} />
                </Section>

                <Section id="jooi-research" icon={Search} title="Problems and Opportunity" index={num("jooi-research")}>
                  <Label>Problems I set out to address</Label>
                  <Rows items={J.problems} marker="ring" />
                  <div className="mt-8"><Label warm>Hypotheses still to test</Label></div>
                  <Tiles items={J.hypotheses} />
                  <p className="mt-5 font-sans text-sm leading-relaxed text-muted-foreground">
                    These come from my own exploration of the problem, not from a measured study, so no research figures or interview findings are claimed.
                  </p>
                </Section>

                <Section id="jooi-users" icon={Users} title="Users and Their Needs" index={num("jooi-users")}>
                  <div className="space-y-3">
                    {J.users.map((u) => (
                      <div key={u.name} className="rounded-2xl border border-border bg-card p-5 md:p-6">
                        <h3 className="font-serif text-xl font-semibold text-foreground">{u.name}</h3>
                        <dl className="mt-3 grid gap-4 md:grid-cols-3">
                          {[["Needs", u.needs], ["Frustration", u.friction], ["How Jooi responds", u.response]].map(([t, v]) => (
                            <div key={t}>
                              <dt className="font-sans text-xs font-semibold text-muted-foreground">{t}</dt>
                              <dd className="mt-1 font-sans text-sm leading-relaxed text-foreground">{v}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 font-sans text-sm text-muted-foreground">Working profiles to design against, to be checked with real users.</p>
                </Section>

                <Section id="jooi-journeys" icon={Route} title="User Journeys" index={num("jooi-journeys")}>
                  <div className="space-y-3">{J.journeys.map((j) => <Flow key={j.title} {...j} />)}</div>
                </Section>

                <Section id="jooi-design" icon={LayoutDashboard} title="Design Decisions" index={num("jooi-design")}>
                  <Pairs items={J.designDecisions} />
                </Section>

                <Section id="jooi-ai" icon={HeartHandshake} title="Human-centred AI" index={num("jooi-ai")}>
                  <p className="mb-6 font-serif text-xl leading-relaxed text-foreground">Jooi is an administrative receptionist, not a medical professional.</p>
                  <Rows items={J.humanAi} marker="ring" />
                </Section>
              </>
            )}

            <Section id="jooi-screens" icon={Smartphone} title="Call Testing and Chats" index={full ? num("jooi-screens") : 1}>
              <Label>Call picked: from ringing to talking</Label>
              <div className="grid gap-10 rounded-3xl bg-[#10233f]/[0.04] px-4 py-8 sm:grid-cols-2">
                {J.callScreens.map((s) => <PhoneFrame key={s.step} screen={s} />)}
              </div>
              <div className="mt-10"><Label warm>Chat and call experience</Label></div>
              <div className="grid gap-10 rounded-3xl bg-[#0b7a75]/[0.06] px-4 py-8 sm:grid-cols-2 xl:grid-cols-3">
                {J.deskScreens.map((s) => <PhoneFrame key={s.step} screen={s} />)}
              </div>
            </Section>

            <Section id="jooi-automation" icon={Workflow} title="Automation View" index={full ? num("jooi-automation") : 2}>
              <Paragraphs items={["I built these n8n workflows to show how a message can be checked, answered, escalated or stopped, with each result saved. On the n8n canvas it is titled DentAssist AI."]} />
              <div className="mt-6 space-y-6">
                {J.n8nShots.map((s, i) => (
                  <figure key={s.title}>
                    <button type="button" onClick={() => setShot(i)} className="block w-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-xl" aria-label={`Enlarge workflow: ${s.title}`}>
                      <img src={s.src} alt={`n8n workflow: ${s.title}`} loading="lazy" className="h-auto w-full" />
                    </button>
                    <figcaption className="mt-2 font-sans text-[13px] leading-relaxed text-muted-foreground">
                      <span className="font-semibold text-foreground">{s.title}.</span> {s.caption} Tap to enlarge.
                    </figcaption>
                  </figure>
                ))}
              </div>
              <ImageLightbox isOpen={shot !== null} onClose={() => setShot(null)} label={shot !== null ? J.n8nShots[shot].title : ""}>
                {shot !== null ? <img src={J.n8nShots[shot].src} alt={J.n8nShots[shot].title} className="h-auto max-h-[85vh] w-full object-contain" /> : undefined}
              </ImageLightbox>
              {full && (
                <div className="mt-8 space-y-3">
                  {J.workflows.map((w) => (
                    <div key={w.name} className="rounded-2xl border border-border bg-card p-5 md:p-6">
                      <h3 className="font-serif text-lg font-semibold text-foreground">{w.name}</h3>
                      <dl className="mt-3 divide-y divide-border">
                        {([["Trigger", w.trigger], ["Input", w.input], ["Processing", w.processing], ["Decisions", w.decisions], ["Output", w.output], ["For the user", w.result]] as const).map(([t, v]) => (
                          <div key={t} className="grid gap-1 py-2 sm:grid-cols-[7rem_1fr] sm:gap-4">
                            <dt className="font-sans text-xs font-semibold text-muted-foreground">{t}</dt>
                            <dd className="font-sans text-sm leading-relaxed text-foreground">{v}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
              )}
            </Section>

            {full && (
              <>
                <Section id="jooi-build" icon={Network} title="Architecture and Build" index={num("jooi-build")}>
                  <div className="mb-6"><Paragraphs items={["I took Jooi beyond screens and built it as a working web app with the patient and clinic sides in one place. Calls run over the internet in the browser, with no phone network involved."]} /></div>
                  <Architecture />
                </Section>

                <Section id="jooi-testing" icon={ClipboardCheck} title="Testing and Validation" index={num("jooi-testing")}>
                  <p className="mb-5 font-sans text-base leading-relaxed text-muted-foreground">
                    Observed results below come only from captures of my own testing. Anything not captured is marked to verify.
                  </p>
                  <ul className="space-y-3">
                    {J.testing.map((t) => (
                      <li key={t.scenario} className="rounded-2xl border border-border bg-card p-4 md:p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-serif text-base font-semibold text-foreground">{t.scenario}</h3>
                          <span className={`rounded-full px-2.5 py-1 font-sans text-[11px] font-semibold ${statusStyle[t.status]}`}>{t.status}</span>
                        </div>
                        <dl className="mt-2 grid gap-2 sm:grid-cols-2 sm:gap-4">
                          <div><dt className="font-sans text-[11px] font-semibold text-muted-foreground">Expected</dt><dd className="font-sans text-sm leading-relaxed text-foreground">{t.expected}</dd></div>
                          <div><dt className="font-sans text-[11px] font-semibold text-muted-foreground">Observed</dt><dd className="font-sans text-sm leading-relaxed text-foreground">{t.observed}</dd></div>
                        </dl>
                      </li>
                    ))}
                  </ul>
                </Section>

                <Section id="jooi-learnings" icon={Puzzle} title="Challenges and Learnings" index={num("jooi-learnings")}>
                  <Pairs items={J.challenges} />
                  <div className="mt-8 border-l-2 border-foreground pl-5">
                    <Label>What I learned</Label>
                    <p className="font-serif text-lg leading-relaxed text-foreground">
                      Building it myself showed me that the hard part of an AI receptionist is not the reply. It is everything around the reply: when to stay silent, who to tell, what to save and how to make each state clear to the person waiting.
                    </p>
                  </div>
                </Section>
              </>
            )}

            <Section id="jooi-outcome" icon={TrendingUp} title="Where It Stands" index={full ? num("jooi-outcome") : 3}>
              <div className="rounded-3xl bg-primary p-6 text-primary-foreground shadow-xl md:p-8">
                <p className="font-sans text-lg leading-relaxed">So far: from concept to a working AI-powered dental receptionist experience.</p>
                <p className="mt-3 font-sans text-base leading-relaxed opacity-80">
                  Designed, built and tested with automated conversation, n8n workflows, human handoff and chat-to-call. It has only just launched, so there are no usage or business figures to report yet.
                </p>
              </div>
            </Section>

            {full && (
              <Section id="jooi-next" icon={RefreshCw} title="What's Next" index={num("jooi-next")}>
                <Rows items={J.future} marker="ring" />
              </Section>
            )}
          </div>
        </div>

        <div className="mx-auto max-w-4xl px-6">
          <div className="mt-16 flex flex-col justify-between gap-6 border-t border-border pb-20 pt-10 sm:flex-row">
            <Link to={`/work/${prev.slug}`} className="group flex items-center gap-3 text-muted-foreground transition-colors hover:text-link">
              <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
              <div>
                <span className="font-sans text-xs uppercase tracking-wider">Previous</span>
                <p className="font-serif text-lg text-foreground group-hover:text-link">{prev.title}</p>
              </div>
            </Link>
            <Link to={`/work/${next.slug}`} className="group flex items-center gap-3 text-right text-muted-foreground transition-colors hover:text-link sm:ml-auto">
              <div>
                <span className="font-sans text-xs uppercase tracking-wider">Next</span>
                <p className="font-serif text-lg text-foreground group-hover:text-link">{next.title}</p>
              </div>
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default JooiCaseStudy;
