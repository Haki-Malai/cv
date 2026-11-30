import { resume, type Project } from "./data/resume.ts";
import { formatTenure, textFor } from "./data/resume-format.ts";

const container =
  "mx-auto px-[15px] tablet:w-[750px] desktop:w-[970px] wide:w-[1170px] print:mt-8";
const row = "-mx-[15px] *:min-w-0 *:px-[15px] tablet:grid";
const contentRow = `${row} tablet:grid-cols-[1fr_2fr] desktop:grid-cols-[1fr_3fr]`;
const sectionTitle =
  "border-b-2 border-dashed border-rule pb-4 text-center text-[3rem] leading-[1.2] font-light print:break-after-avoid";
const entryTitle = "mb-[0.1rem] text-[2.5rem] leading-[1.2] font-medium print:break-after-avoid";
const projectLinkText = "text-[1.5rem] font-light italic";
const details = "flex flex-col justify-center text-center print:break-after-avoid";
const paragraph = "mb-3 text-justify";
const introduction = `${paragraph} px-10 py-4 text-[1.4rem] italic print:mt-4 print:px-4 print:py-0 print:text-left`;
const accomplishments = "list-disc space-y-2 ps-7";
const icon = "inline-block h-[1em] bg-current align-[-0.125em] mask-contain mask-center mask-no-repeat";
const brandIcons = {
  github: "w-[0.969em] mask-[url(@fortawesome/fontawesome-free/svgs/brands/github.svg)]",
  linkedin: "w-[0.875em] mask-[url(@fortawesome/fontawesome-free/svgs/brands/linkedin.svg)]",
};
const companyIcons = {
  Judgmatic: "mask-[url(@fortawesome/fontawesome-free/svgs/solid/balance-scale.svg)]",
  Roomr: "mask-[url(@fortawesome/fontawesome-free/svgs/solid/couch.svg)]",
  "Heavi AI": "mask-[url(@fortawesome/fontawesome-free/svgs/solid/truck.svg)]",
  "Latency Labs": "mask-[url(@fortawesome/fontawesome-free/svgs/solid/microchip.svg)]",
  Unbound: "mask-[url(@fortawesome/fontawesome-free/svgs/solid/cubes.svg)]",
  "Redouble AI": "mask-[url(@fortawesome/fontawesome-free/svgs/solid/project-diagram.svg)]",
  "Phenix Space": "mask-[url(@fortawesome/fontawesome-free/svgs/solid/satellite.svg)]",
};
const socialButton = [
  "relative isolate grid size-24 place-items-center rounded-full text-[3rem] text-ink",
  "transition-colors duration-300 ease-[ease] hover:text-paper focus-visible:text-paper",
  "before:absolute before:inset-0 before:-z-1 before:scale-90 before:rounded-full",
  "before:shadow-[inset_0_0_0_35px_var(--color-paper)]",
  "before:transition-[box-shadow,scale] before:duration-300 before:ease-[ease]",
  "hover:before:scale-100 hover:before:shadow-[inset_0_0_0_2px_var(--color-paper)]",
  "focus-visible:before:scale-100 focus-visible:before:shadow-[inset_0_0_0_2px_var(--color-paper)]",
].join(" ");

function IconLink({ href, iconClass, label, text, className }: {
  href: string;
  iconClass: string;
  label: string;
  text?: string;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={className}>
      <span className={`${icon} ${iconClass}`} aria-hidden="true" />
      {text}
    </a>
  );
}

function CompanyLink({ name, url }: { name: "Exponential" | keyof typeof companyIcons; url: string }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${name} (opens in a new tab)`}
      className="group inline-flex min-h-10 items-center gap-3 no-underline! focus-visible:outline-offset-2">
      {name === "Exponential" ? (
        <img className="print:hidden" src="/images/exponential-favicon.png" alt="" width="20" height="20" />
      ) : (
        <span className={`${icon} w-[1.25em] text-[1.5rem] print:hidden ${companyIcons[name]}`} aria-hidden="true" />
      )}
      <span className="underline-offset-2 group-hover:underline">{name}</span>
    </a>
  );
}

function EmailLink() {
  return <a href={`mailto:${resume.email}`} target="_blank" rel="noopener noreferrer">{resume.email}</a>;
}

function ProjectEntry({ project }: { project: Project }) {
  const { id, title, quote, description, link, repository } = project;

  return (
    <article className={`${contentRow} mt-12 border-b border-dashed border-rule pb-[0.8rem]`}>
      <div className={`${details} mb-8 tablet:text-left print:text-left`}>
        <h4 id={id} className={entryTitle}>{title}</h4>
        {link && (
          <a className={projectLinkText} href={link.url} target="_blank" rel="noopener noreferrer">
            {link.icon && (
              <>
                <span
                  className={`${icon} w-[1.25em] mask-[url(@fortawesome/fontawesome-free/svgs/solid/gamepad.svg)]`}
                  aria-hidden="true"
                />{" "}
              </>
            )}
            {link.label ?? link.url}
          </a>
        )}
        {repository && (
          <p className="mb-[0.3rem]">
            <IconLink
              href={repository}
              iconClass={brandIcons.github}
              label={`${resume.repositoryLabel} for ${title} on GitHub`}
              text={resume.repositoryLabel}
              className={`${projectLinkText} inline-flex items-center gap-2`}
            />
          </p>
        )}
      </div>
      <div>
        <p className={introduction}>{quote}</p>
        <p className={paragraph}>{description}</p>
      </div>
    </article>
  );
}

export default function Resume() {
  const { exponential } = resume.experience;

  return (
    <>
      <header className={`${container} mt-20`}>
        <div className={`${row} tablet:grid-cols-2 wide:grid-cols-[2fr_1fr] print:grid print:grid-cols-2`}>
          <div className="text-center tablet:mt-12 tablet:text-left print:text-left">
            <h1 className="mb-[0.1rem] text-[4rem] leading-[1.2] font-medium">{resume.name}</h1>
            <h2 className="mb-3 text-[2rem] leading-[1.2] font-light">{resume.title}</h2>
          </div>
          <div className="text-center tablet:text-right print:text-right [&_a]:font-medium [&_p]:mb-[0.3rem]">
            <ul className="mb-8 flex justify-center *:pl-3 tablet:justify-end print:hidden">
              <li><IconLink href={resume.github} iconClass={brandIcons.github} label="GitHub" className={socialButton} /></li>
              <li><IconLink href={resume.linkedin} iconClass={brandIcons.linkedin} label="LinkedIn" className={socialButton} /></li>
            </ul>
            <p>Email: <EmailLink /></p>
            <p>Phone: {resume.phone}</p>
          </div>
        </div>
      </header>

      <main aria-label="Content">
        <section className={`${container} mt-12`} aria-labelledby="about">
          <h3 id="about" className={`${sectionTitle} mb-16 print:mb-8`}>About Me</h3>
          <div className="flow-root">
            <div className="relative mx-auto mb-[18px] w-[320px] max-w-full after:absolute after:inset-0 after:rounded-full after:shadow-[inset_0_0_20px_#636161] tablet:float-left tablet:mx-0 tablet:mt-[6px] tablet:mr-[14px] tablet:mb-0 tablet:[shape-outside:circle(50%)_border-box] tablet:[shape-margin:14px] desktop:mt-0 print:hidden">
              <img className="block h-auto w-full rounded-full" src={resume.profileImage} alt={resume.name} width="320" height="320" />
            </div>
            <div className="about-copy space-y-3 text-justify text-[1.7rem]">
              <p>
                {resume.greeting} {resume.about} {resume.employmentNote}{" "}
                <strong><a href={exponential.url} target="_blank" rel="noopener noreferrer">{exponential.name}</a></strong>.
              </p>
              <p>{resume.outsideOfWork}</p>
            </div>
          </div>
        </section>

        <section className={`${container} mt-12`} aria-labelledby="experience">
          <h3 id="experience" className={sectionTitle}>Experience</h3>
          <article className={`${contentRow} mt-12`}>
            <div className="mb-6">
              <h4 className={entryTitle}>
                <CompanyLink name={exponential.name} url={exponential.url} />
              </h4>
              <p className="font-light">{exponential.role}</p>
              <p className="font-light">{formatTenure(exponential.tenure, "web")}</p>
            </div>
            <div className="space-y-8">
              <p className={introduction}>{exponential.summary.web}</p>
              <p className="text-[2rem] font-medium print:break-after-avoid">{exponential.contributionsTitle}</p>
              {exponential.companies.map((company) => (
                <section key={company.url} className="print:break-inside-avoid">
                  <h5 className="mb-2 text-[1.8rem] font-medium">
                    <CompanyLink name={company.name} url={company.url} />
                  </h5>
                  <ul className={accomplishments}>
                    {textFor(company.accomplishments, "web").map((text) => <li key={text}>{text}</li>)}
                  </ul>
                </section>
              ))}
            </div>
          </article>
          {resume.experience.earlierRoles.map((job) => (
            <article key={job.name} className={`${contentRow} mt-12 border-t border-dashed border-rule pt-8`}>
              <div className="mb-6 print:break-after-avoid">
                <h4 className={entryTitle}>{job.name}</h4>
                <p className="font-light">{job.role}</p>
                <p className="font-light">{formatTenure(job.tenure, "web")}</p>
                <p className="font-light">{job.location}</p>
              </div>
              <ul className={accomplishments}>
                {textFor(job.accomplishments, "web").map((text) => <li key={text}>{text}</li>)}
              </ul>
            </article>
          ))}
        </section>

        <section className={`${container} mt-12`} aria-labelledby="education">
          <h3 id="education" className={sectionTitle}>Education</h3>
          <div className="mt-12">
            <div className={`${details} mb-[0.3rem] [&_p]:mb-[0.3rem] [&_p]:font-light`}>
              <h4 id="ionian-university" className={entryTitle}>{resume.education.institution}</h4>
              <p><strong className="font-medium">{resume.education.degree}</strong></p>
              <p>{resume.education.year}</p>
            </div>
            {textFor(resume.education.paragraphs, "web").map((text) => <p key={text} className={paragraph}>{text}</p>)}
          </div>
        </section>

        <section className={`${container} mt-12`} aria-labelledby="projects">
          <h3 id="projects" className={sectionTitle}>Projects</h3>
          {resume.projects.map((project) => <ProjectEntry key={project.id} project={project} />)}
        </section>

        <section className={`${container} mt-12`} aria-labelledby="hobbies-and-interests">
          <h3 id="hobbies-and-interests" className={`${sectionTitle} mb-16 print:mb-8`}>Hobbies and Interests</h3>
          <p className={paragraph}>{resume.hobbiesIntro}</p>
          <ul className="mb-4 list-disc ps-[40px]">{resume.hobbies.map((hobby) => <li key={hobby}>{hobby}</li>)}</ul>
        </section>
      </main>

      <footer className={`${container} mt-40 text-center font-light italic`}>
        <p className="mb-3">{resume.name} - <EmailLink />&nbsp;- {resume.references}</p>
        <p id="fun-fact" className="mt-6 mb-8 font-normal not-italic">
          <strong>Fun fact</strong>{" · "}
          {resume.funFacts.map((fact, index) => <span key={fact} hidden={index !== 0}>{fact}</span>)}
        </p>
      </footer>
    </>
  );
}
