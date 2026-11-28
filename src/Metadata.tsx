import { resume } from "./data/resume.ts";

const canonicalUrl = "https://hakimalai.com/";
export const tagManagerId = "GTM-W65D5C8Z";

export default function Metadata({ production }: { production: boolean }) {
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
      {production && (
        <script>{`window.dataLayer = window.dataLayer || [];
window.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'});
const gtm = document.createElement('script');
gtm.async = true;
gtm.src = 'https://www.googletagmanager.com/gtm.js?id=${tagManagerId}';
document.head.appendChild(gtm);`}</script>
      )}
    </>
  );
}
