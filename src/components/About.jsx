import { useState } from "react";
import { Reveal } from "./Reveal";
import { ShowMore } from "./ShowMore";

const experience = [
  {
    org: "Finosu (YC S24)",
    role: "Forward Deployed Engineer, Intern",
    place: "New York, NY",
    period: "Jun — Aug 2026",
    notes: [
      "Built the system that summarizes earlier calls for the voice agent. It has handled more than 1.4 million calls. In a side-by-side test on live traffic, average call-quality scores were 70% higher than with the previous system.",
      "Built the account and document lookup tools for chatbots in 12 lenders’ portals serving 151,600 borrowers.",
      "Tested outbound calls triggered by a portal login. The test group had 4× the on-time repayment rate of the control group. I also automated post-call triage, saving analysts about 40 hours of manual review a week.",
      "Moved inbound and outbound agents onto one configuration library so the team could swap and compare speech and language models without redeploying. Fixed 15 security vulnerabilities.",
    ],
  },
  {
    org: "Layout",
    role: "Co-Founder & CTO",
    place: "Amherst, MA",
    period: "Oct 2024 — Present",
    notes: [
      "Set up the AWS backend with Lambda, DynamoDB, and S3, and used Cognito for sign-in.",
      "Recruited and led seven engineers. We built the 3D editor in Babylon.js and added Stripe billing and furniture generation.",
    ],
  },
  {
    org: "Google exploreCSR — Brown University",
    role: "Undergraduate AI Researcher",
    place: "Providence, RI",
    period: "Jan — Apr 2025",
    notes: [
      "Led implementation for a five-person team turning CAD models into sketches. With graph attention networks and custom CUDA operations, the model converged 17% faster and accuracy went from 87% to 93%.",
      "Took first place at the Brown & Google Undergraduate CS Research Symposium, which included 40 researchers.",
    ],
  },
  {
    org: "Amherst College",
    role: "Gregory S. Call SWE Intern",
    place: "Amherst, MA",
    period: "2024",
    notes: [
      "Used UNet++ and TensorFlow to spot crevasses in Sentinel-1 satellite images. Accuracy went from 92.8% to 99.1%.",
      "Packaged the workflow so it could run consistently on an A100 GPU cluster.",
    ],
  },
];

const INITIAL = 2;

export const About = () => {
  const [expanded, setExpanded] = useState(false);
  const shownJobs = expanded ? experience : experience.slice(0, INITIAL);

  return (
    <section id="about" className="container-site pt-24 md:pt-32">
    <div className="section-rule mb-10 md:mb-14">
      <h2 className="eyebrow flex items-baseline gap-3">
        about
      </h2>
      <span className="mono-label">new york, ny</span>
    </div>

    <div className="grid gap-12 md:grid-cols-12 md:gap-10">
      <Reveal className="md:col-span-7">
        <p className="text-[clamp(1.35rem,2.6vw,2rem)] font-medium leading-[1.25] tracking-[-0.02em]">
          When someone asks about their loan, the answer has to make sense for
          their account.
        </p>
        <p className="mt-6 max-w-[38rem] text-base leading-[1.6] text-muted-foreground">
          At Finosu, each lender had its own portal and its own way of storing
          customer data. I built the tools that let the chat look up somebody’s
          account before it answered.
        </p>
        <p className="mt-4 max-w-[38rem] text-base leading-[1.6] text-muted-foreground">
          At Layout, the question was different. Could we help someone picture
          what a room would look like before they moved a single piece of furniture?
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-8">
          <a href="#contact" className="link-line text-sm font-medium">
            get in touch →
          </a>
          <a
            href="/Bilal-Tariq-Resume.pdf"
            download
            className="link-line text-sm text-muted-foreground"
          >
            download resume ↓
          </a>
        </div>
      </Reveal>

      <Reveal className="md:col-span-5" delay={100}>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8">
          <div>
            <dt className="mono-label mb-2">education</dt>
            <dd className="text-sm leading-relaxed">
              amherst college
              <br />
              <span className="text-muted-foreground">cs &amp; math, ba</span>
            </dd>
          </div>
          <div>
            <dt className="mono-label mb-2">graduating</dt>
            <dd className="text-sm leading-relaxed">
              may 2027
              <br />
              <span className="text-muted-foreground">gpa 3.86 · major 3.91</span>
            </dd>
          </div>
          <div>
            <dt className="mono-label mb-2">currently</dt>
            <dd className="text-sm leading-relaxed">
              building{" "}
              <a
                href="https://withlayout.com"
                target="_blank"
                rel="noopener noreferrer"
                className="link-line"
              >
                Layout
              </a>
            </dd>
          </div>
          <div className="col-span-2">
            <dt className="mono-label mb-2">honors &amp; leadership</dt>
            <dd className="text-sm leading-relaxed text-muted-foreground">
              MeikleJohn Fellowship ($5,000 startup R&amp;D grant) · AI in the Liberal
              Arts Fellow · E-Board, CS Club · Core Organizer, “Hack The Herd”
            </dd>
          </div>
        </dl>
      </Reveal>
    </div>

    {/* Experience — an index, not a stack of cards */}
    <div className="mt-20 md:mt-28">
      <div className="section-rule mb-2">
        <h3 className="eyebrow flex items-baseline gap-3">
          experience
          <span className="mono-label">({String(experience.length).padStart(2, "0")})</span>
        </h3>
        <span className="mono-label">2024 — 2026</span>
      </div>

      <div id="experience-list">
      {shownJobs.map((job, i) => (
        <Reveal
          key={job.org}
          delay={i * 70}
          className="group grid gap-3 border-b border-border py-7 md:grid-cols-12 md:gap-6"
        >
          <div className="md:col-span-2">
            <p className="mono-label">{job.period}</p>
            <p className="mono-label mt-1 opacity-60">{job.place}</p>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-lg font-medium tracking-tight">{job.org}</h4>
            <p className="mono-label mt-1">{job.role}</p>
          </div>

          <ul className="space-y-2 md:col-span-6">
            {job.notes.map((note) => (
              <li
                key={note}
                className="flex gap-3 text-sm leading-[1.6] text-muted-foreground"
              >
                <span className="mt-[0.6em] size-1 shrink-0 rounded-full bg-brand" />
                {note}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
      </div>

      {experience.length > INITIAL && (
        <ShowMore
          expanded={expanded}
          onToggle={() => setExpanded((open) => !open)}
          controls="experience-list"
          hidden={experience.length - INITIAL}
          noun="roles"
        />
      )}
    </div>
    </section>
  );
};
