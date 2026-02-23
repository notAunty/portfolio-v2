import habyteImage from "../img/featured/habyte.png";
import umrImage from "../img/featured/umr.png";
import stickyNotesImage from "../img/featured/sticky_notes.png";
import nyesImage from "../img/featured/nyes.png";
import ogImage from "../img/featured/og.jpg";

const skills = {
  Languages: [
    "CSS/Sass",
    "JavaScript",
    "TypeScript",
    "Dart",
    "SQL",
    "Python",
    "Java",
    "HTML",
    "C#",
  ],
  Frameworks: [
    "React.js",
    "Vue.js",
    "Svelte",
    "Node.js",
    "Express.js",
    "Flutter",
    "Nest.js",
    "Pandas",
    "Scikit-learn",
    "Unity",
    "Jekyll",
  ],
  Tools: [
    "Git",
    "Linux",
    "PostgreSQL",
    "Amazon Redshift",
    "npm/yarn",
    "Postman",
    "Jupyter Notebook",
  ],
  Other: [
    "Heroku",
    "Netlify",
    "Firebase",
    "Amazon S3",
    "Google Cloud",
    "Amazon AWS",
    "Figma",
  ],
};

const experiences = [
  {
    company: "Auxillio Pte. Ltd.",
    time: "Jul - Nov 2021",
    role: "Full-stack Web Developer",
  },
  {
    company: "Institute of Research Management University of Malaya (UMR)",
    url: "https://umresearch.um.edu.my/",
    time: "Apr - Jul 2021",
    role: "Flutter Front-end Developer & UI/UX Designer",
  },
  {
    company: "Moneylion FinTech",
    url: "https://www.moneylion.com",
    time: "Aug 2020 - Feb 2021",
    role: "Data Scientist Intern",
  },
  {
    company: "National Young Economic Summit (UM) 2020",
    url: "https://www.linkedin.com/company/nyes",
    time: "Dec 2019 - Feb 2020",
    role: "UI/UX Designer & Flutter Front-end Developer",
  },
];

const featuredProjects = [
  {
    title: "Habyte Habit Tracker",
    href: "https://github.com/notAunty/habyte",
    image: habyteImage.src,
    description:
      "An app to keep track of habits through many means, from timer to incrementing counts.",
  },
  {
    title: "University of Malaya Research",
    href: "https://topdrawer.umresearch.um.edu.my/",
    image: umrImage.src,
    description:
      "A responsive Flutter Web app that solves service friction for 2000+ UM researchers.",
  },
  {
    title: "Sticky Notes",
    href: "https://github.com/notAunty/sticky_notes",
    image: stickyNotesImage.src,
    description:
      "A sticky notes app made as part of a workshop to teach Flutter app-building basics.",
  },
  {
    title: "NYES UM 2020",
    image: nyesImage.src,
    description:
      "A game challenge app for participants and judges to submit scores and evaluate projects.",
  },
  {
    title: "AppClub Internship UI Mockup",
    image: ogImage.src,
    description:
      "An unofficial redesign concept focused on modernizing AppClub internship application flow.",
  },
];

function LinkedTitle({ title, href }) {
  if (!href) {
    return <h3 className="text-lg font-semibold text-[#1b1f27]">{title}</h3>;
  }

  return (
    <h3 className="text-lg font-semibold text-[#1b1f27]">
      <a className="underline decoration-[#c7663d]/45 underline-offset-4 hover:text-[#c7663d]" href={href} target="_blank" rel="noreferrer">
        {title}
      </a>
    </h3>
  );
}

export default function PortfolioSections() {
  return (
    <main className="fade-in space-y-10 pb-8">
      <section id="home" className="soft-card px-6 py-8 md:px-10">
        <p className="mb-2 text-sm font-medium uppercase tracking-[0.18em] text-[#7d543f]">Hi, my name is</p>
        <h1 className="text-4xl font-bold leading-tight text-[#1b1f27] md:text-6xl">Khan Soh</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[#4f596b] md:text-lg">
          I am a design-minded full-stack developer and data scientist focused on building products that are
          useful, reliable, and easy to enjoy.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            className="rounded-full bg-[#c7663d] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#a75534]"
            href="mailto:ksoh@tuta.io"
          >
            Get in touch
          </a>
          <a
            className="rounded-full border border-[#c7663d]/40 px-5 py-2 text-sm font-semibold text-[#c7663d] transition hover:bg-[#f3c7a8]/25"
            href="/blog"
          >
            Visit blog
          </a>
        </div>
      </section>

      <section id="about" className="soft-card px-6 py-8 md:px-10">
        <h2 className="text-2xl font-semibold text-[#1b1f27]">Background</h2>
        <div className="mt-4 space-y-4 text-[#4f596b]">
          <p>
            I am a Computer Science graduate from University of Malaya, where I specialized in Artificial
            Intelligence.
          </p>
          <p>
            I previously interned at Moneylion FinTech as a Data Scientist and enjoy building products that are
            intuitive for people while still being grounded in meaningful data.
          </p>
          <p>
            Outside of building software, I enjoy singing old songs, exercise, and spending time learning new
            tools.
          </p>
          <a className="font-medium text-[#c7663d] underline underline-offset-4" href="mailto:ksoh@tuta.io">
            Currently seeking job opportunities.
          </a>
        </div>
      </section>

      <section id="experiences" className="soft-card px-6 py-8 md:px-10">
        <h2 className="text-2xl font-semibold text-[#1b1f27]">Related Experience</h2>
        <div className="mt-6 grid gap-4">
          {experiences.map((experience) => (
            <article className="rounded-xl border border-[#ead9cb] bg-white/70 p-4" key={experience.company}>
              <LinkedTitle title={experience.company} href={experience.url} />
              <p className="mt-1 text-sm font-medium text-[#7d543f]">{experience.time}</p>
              <p className="mt-2 text-[#4f596b]">{experience.role}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="soft-card px-6 py-8 md:px-10">
        <h2 className="text-2xl font-semibold text-[#1b1f27]">Skills</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {Object.entries(skills).map(([category, values]) => (
            <article key={category}>
              <h3 className="text-base font-semibold uppercase tracking-wide text-[#7d543f]">{category}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {values.map((value) => (
                  <li className="rounded-full bg-[#f7efe8] px-3 py-1 text-sm text-[#4f596b]" key={value}>
                    {value}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="soft-card px-6 py-8 md:px-10">
        <h2 className="text-2xl font-semibold text-[#1b1f27]">Featured Projects</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <article className="overflow-hidden rounded-2xl border border-[#ead9cb] bg-white" key={project.title}>
              <img alt={project.title} className="h-44 w-full object-cover" loading="lazy" src={project.image} />
              <div className="space-y-2 p-4">
                <LinkedTitle title={project.title} href={project.href} />
                <p className="text-sm leading-6 text-[#4f596b]">{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
