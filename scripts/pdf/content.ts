import { resume } from "../../src/data/resume.ts";
import { formatTenure, textFor } from "../../src/data/resume-format.ts";

export const pdfPath = "public/pdf/haki-malai-resume.pdf";

type Block =
  | [kind: "cvName" | "cvSection" | "cvEducation" | "cvIntro" | "cvClient" | "cvBullet", text: string]
  | [kind: "cvContact", email: string, phone: string, website: string]
  | [kind: "cvEntry", organization: string, date: string, title: string, location: string]
  | [kind: "cvSkill", label: string, details: string];

/** Select the PDF's sections in reading order. Both typesetting and the extraction check use these fields.
 * @returns The contents of each LaTeX command, as plain text.
 */
export function pdfBlocks(): Block[] {
  const { exponential, earlierRoles } = resume.experience;
  const { education } = resume;
  const blocks: Block[] = [
    ["cvName", resume.name],
    ["cvContact", resume.email, resume.phone, new URL(resume.website).host],
    ["cvSection", "WORK EXPERIENCE"],
    ["cvEntry", exponential.name, formatTenure(exponential.tenure, "pdf"), exponential.role, ""],
    ["cvIntro", exponential.summary.pdf],
  ];
  for (const company of exponential.companies) {
    const accomplishments = textFor(company.accomplishments, "pdf");
    if (!accomplishments.length) continue;
    blocks.push(["cvClient", company.name]);
    for (const text of accomplishments) blocks.push(["cvBullet", text]);
  }
  for (const job of earlierRoles) {
    blocks.push(["cvEntry", job.name, formatTenure(job.tenure, "pdf"), job.role, job.location]);
    for (const text of textFor(job.accomplishments, "pdf")) blocks.push(["cvBullet", text]);
  }
  blocks.push(["cvEducation", "EDUCATION"],
    ["cvEntry", education.institution, String(education.year), education.degree, education.location]);
  for (const text of textFor(education.paragraphs, "pdf")) blocks.push(["cvBullet", text]);
  blocks.push(["cvSection", "SKILLS"]);
  for (const { label, details } of resume.skills) blocks.push(["cvSkill", label + ":", details]);
  return blocks;
}
