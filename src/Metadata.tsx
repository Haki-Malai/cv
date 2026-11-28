import { resume } from "./data/resume.ts";

const canonicalUrl = "https://hakimalai.com/";

export default function Metadata() {
  const description = resume.about.split("\n")[0].trim();
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    headline: resume.title,
    name: resume.name,
    url: canonicalUrl,
    description,
  };

  return (
    <>
      <title>{`${resume.name} | ${resume.title}`}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:title" content={resume.title} />
      <meta property="og:description" content={description} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={resume.title} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={resume.title} />
      <script type="application/ld+json">{JSON.stringify(website)}</script>
    </>
  );
}
