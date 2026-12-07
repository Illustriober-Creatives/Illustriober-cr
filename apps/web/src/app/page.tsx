import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ProjectGallery } from "@/components/ProjectGallery";
import { SiteCheckPanel } from "@/components/home/SiteCheckPanel";
import styles from "@/components/home/home.module.css";
import { services } from "@/content/services";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  path: "/",
  description:
    "Illustriober builds fast, scalable and secure websites, web apps and mobile apps, and fixes the ones you already have. Software studio in Nairobi, Kenya.",
});

const standards = [
  {
    title: "Performance",
    points: [
      "A speed budget is set before design starts.",
      "Images and code are split so a phone downloads only what it needs.",
      "Every release is checked on a mid-range phone, not just a laptop.",
    ],
  },
  {
    title: "Scalability",
    points: [
      "Built on well-supported tools: Next.js, Node.js and PostgreSQL.",
      "Pages are pre-built and cached wherever the content allows.",
      "Deploys are automated and roll back when a health check fails.",
    ],
  },
  {
    title: "Security",
    points: [
      "Encrypted connections and strict security headers on every page.",
      "Hashed passwords, short-lived sessions and role-based access.",
      "Dependencies are watched, and the database is backed up before every deploy.",
    ],
  },
];

const steps = [
  ["Scope", "We agree what to build first, the budget and what done looks like."],
  ["Design", "You click through the key screens before any code is written."],
  ["Build", "Working releases you can try every week, with progress you can see."],
  ["Launch & support", "We go live, hand over the documentation and keep it updated if you want us to."],
] as const;

const container = "mx-auto max-w-7xl px-5 md:px-8";

export default function Home() {
  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <div className={`${container} grid gap-12 pb-16 pt-36 md:pb-24 md:pt-44 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:items-center lg:gap-16`}>
          <div>
            <h1 className={`${styles.display} text-[clamp(2.1rem,9.4vw,4rem)] lg:text-[clamp(4rem,5.4vw,5.25rem)]`}>
              <span className={styles.heroLine}>Fast to load.</span>
              <span className={styles.heroLine}>Ready to scale.</span>
              <span className={styles.heroLine}>Hard to break.</span>
            </h1>
            <p className={`${styles.lede} mt-8 max-w-xl text-lg leading-7 md:text-xl md:leading-8`}>
              Illustriober builds websites, web apps and mobile apps for businesses that can&apos;t afford slow pages or leaked data. Based in Nairobi.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link className={styles.primaryAction} href="/enquiry">
                Start a project
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <a className={styles.quietAction} href="#services">See what we build</a>
            </div>
          </div>
          <SiteCheckPanel />
        </div>
      </section>

      <section aria-labelledby="services-title" className="scroll-mt-24 py-20 md:py-28" id="services">
        <div className={container}>
          <div className="grid gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-end">
            <h2 className={`${styles.display} text-4xl md:text-6xl`} id="services-title">What we build</h2>
            <p className={`${styles.muted} max-w-lg text-lg leading-7`}>
              Four services, each built to the same standard. Pick the closest one and we&apos;ll start the brief from there.
            </p>
          </div>
          <ul className="mt-12 border-b border-[rgba(20,24,26,0.14)]">
            {services.map((service) => (
              <li key={service.id}>
                <Link className={styles.serviceRow} href={`/enquiry?service=${service.id}`}>
                  <span className={`${styles.display} text-2xl md:text-[2rem]`}>{service.title}</span>
                  <span className={`${styles.serviceText} text-base leading-7`}>{service.summary}</span>
                  <span aria-hidden="true" className={styles.serviceArrow}>
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="standard-title" className={`${styles.standard} py-20 md:py-28`}>
        <div className={container}>
          <h2 className={`${styles.display} max-w-3xl text-4xl md:text-6xl`} id="standard-title">
            What fast, scalable and secure mean here
          </h2>
          <p className={`${styles.muted} mt-6 max-w-2xl text-lg leading-7`}>
            Not adjectives. These are the practices every project follows, and the ones this site runs on.
          </p>
          <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
            {standards.map((standard) => (
              <div className={`${styles.pillar} ${standard.title === "Security" ? styles.pillarSecure : ""}`} key={standard.title}>
                <h3 className={`${styles.display} text-2xl md:text-3xl`}>{standard.title}</h3>
                <ul className={`${styles.pillarList} mt-6 space-y-4 text-base leading-7`}>
                  {standard.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="work-title" className="py-20 md:py-28">
        <div className={container}>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className={`${styles.display} text-4xl md:text-6xl`} id="work-title">Concept builds</h2>
              <p className={`${styles.muted} mt-5 max-w-xl text-lg leading-7`}>
                Studies we designed and built to show how we work. Client projects will be added here as they launch.
              </p>
            </div>
            <Link className={styles.textLink} href="/work">
              See all work
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <ProjectGallery compact limit={3} />
        </div>
      </section>

      <section aria-labelledby="process-title" className="pb-20 md:pb-28">
        <div className={container}>
          <h2 className={`${styles.display} text-3xl md:text-5xl`} id="process-title">How a project runs</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, copy], index) => (
              <li className={styles.step} key={title}>
                <span className={`${styles.stepNumber} text-sm`}>{index + 1}</span>
                <h3 className="mt-3 text-xl font-bold">{title}</h3>
                <p className={`${styles.muted} mt-2 text-base leading-7`}>{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="closing-title" className={styles.closing}>
        <div className={`${container} flex flex-col gap-10 py-20 md:flex-row md:items-end md:justify-between md:py-28`}>
          <div>
            <h2 className={`${styles.display} max-w-2xl text-4xl md:text-6xl`} id="closing-title">Tell us what you need built.</h2>
            <p className={`${styles.lede} mt-6 max-w-lg text-lg leading-7`}>
              A few lines about the problem and who it&apos;s for are enough to start.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4">
            <Link className={styles.primaryAction} href="/enquiry">
              Start a project
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <a className={styles.quietAction} href="mailto:hello@illustriober.com">hello@illustriober.com</a>
          </div>
        </div>
      </section>
    </div>
  );
}
