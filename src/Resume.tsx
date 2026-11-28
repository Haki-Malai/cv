import { resume, type Project } from "./data/resume.ts";

const container =
  "mx-auto px-[15px] tablet:w-[750px] desktop:w-[970px] wide:w-[1170px] print:mt-8";
const row = "-mx-[15px] *:min-w-0 *:px-[15px] tablet:grid";
const contentRow = `${row} tablet:grid-cols-[1fr_2fr] desktop:grid-cols-[1fr_3fr]`;
const sectionTitle =
  "border-b-2 border-dashed border-rule pb-4 text-center text-[3rem] leading-[1.2] font-light print:break-after-avoid";
const entryTitle = "mb-[0.1rem] text-[2.5rem] leading-[1.2] font-medium print:break-after-avoid";
const details = "flex flex-col justify-center text-center print:break-after-avoid";
const paragraph = "mb-3 text-justify";
const icon = "inline-block h-[1em] bg-current align-[-0.125em] mask-contain mask-center mask-no-repeat";
const brandIcons = {
  github: "w-[0.969em] mask-[url(@fortawesome/fontawesome-free/svgs/brands/github.svg)]",
  linkedin: "w-[0.875em] mask-[url(@fortawesome/fontawesome-free/svgs/brands/linkedin.svg)]",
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

function BrandLink({ href, brand, label, className }: {
  href: string;
  brand: keyof typeof brandIcons;
  label: string;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={className}>
      <span className={`${icon} ${brandIcons[brand]}`} aria-hidden="true" />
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
          <a className="text-[1.5rem] font-light italic" href={link.url} target="_blank" rel="noopener noreferrer">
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
          <p className="mb-[0.3rem] font-light print:hidden">
            <BrandLink href={repository} brand="github" label={`${title} on GitHub`} />
          </p>
        )}
      </div>
      <div>
        <p className={`${paragraph} px-10 py-4 text-[1.4rem] italic print:mt-4 print:px-4 print:py-0 print:text-left`}>
          {quote}
        </p>
        <p className={paragraph}>{description}</p>
      </div>
    </article>
  );
}

export default function Resume() {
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
              <li><BrandLink href={resume.github} brand="github" label="GitHub" className={socialButton} /></li>
              <li><BrandLink href={resume.linkedin} brand="linkedin" label="LinkedIn" className={socialButton} /></li>
            </ul>
            <p>Email: <EmailLink /></p>
            <p>Phone: {resume.phone}</p>
          </div>
        </div>
      </header>

      <main aria-label="Content">
        <section className={`${container} mt-12`} aria-labelledby="about">
          <h3 id="about" className={`${sectionTitle} mb-16 print:mb-8`}>About</h3>
          <div className={contentRow}>
            <div className="print:hidden">
              <div className="relative mx-auto mb-8 w-[200px] max-w-full after:absolute after:inset-0 after:rounded-full after:shadow-[inset_0_0_20px_#636161]">
                <img className="block h-auto w-full rounded-full" src={resume.profileImage} alt={resume.name} width="200" height="200" />
              </div>
            </div>
            <div><p className={paragraph}>{resume.about}</p></div>
          </div>
        </section>

        <section className={`${container} mt-12`} aria-labelledby="education">
          <h3 id="education" className={sectionTitle}>Education</h3>
          <div className="mt-12">
            <div className={`${details} mb-[0.3rem] [&_p]:mb-[0.3rem] [&_p]:font-light`}>
              <h4 id="ionian-university" className={entryTitle}>{resume.education.institution}</h4>
              <p><strong className="font-medium">{resume.education.degree}</strong></p>
              <p>{resume.education.year}</p>
            </div>
            {resume.education.paragraphs.map((text) => <p key={text} className={paragraph}>{text}</p>)}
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
      </footer>
    </>
  );
}
