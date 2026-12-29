export interface SeriesSeoInfo {
  title: string;
  genre?: string;
  language?: string;
  publisher?: string;
  description?: string;
  total_covers?: number;
}

export interface IssueSeoInfo {
  number?: number;
  title?: string;
  alt?: string;
}

/**
 * Generates an SEO-rich, descriptive alt text for a series cover image.
 */
export function generateCoverAlt(series: SeriesSeoInfo): string {
  const lang = series.language ? `${series.language} ` : "";
  const genre = series.genre ? `${series.genre}, ` : "";
  const pub = series.publisher ? ` - Uitgegee deur ${series.publisher}` : "";
  return `Oorspronklike voorblad van die Suid-Afrikaanse fotoverhaal-reeks ${series.title} (${genre}${lang}fotoverhaal)${pub}`;
}

/**
 * Generates an SEO-rich, descriptive alt text for an individual issue cover image.
 */
export function generateIssueAlt(
  seriesTitle: string,
  issue: IssueSeoInfo,
  language?: string,
  genre?: string,
  publisher?: string
): string {
  if (issue.alt && issue.alt.trim().length > 0) {
    return issue.alt;
  }
  const rawTitle = (issue.title || "").trim();
  const isGeneric = !rawTitle || ["geen titel", "no title"].includes(rawTitle.toLowerCase());
  const cleanTitlePart = isGeneric ? "" : `: "${rawTitle}"`;
  const langText = language ? `${language} ` : "";
  const genreText = genre ? `, ${genre}` : "";
  const pubText = publisher ? ` - ${publisher}` : "";
  
  if (issue.number) {
    return `Vintage voorblad van ${seriesTitle} Uitgawe #${issue.number}${cleanTitlePart} (${langText}fotoverhaal${genreText})${pubText}`;
  }
  return `Historiese voorblad van ${seriesTitle}${cleanTitlePart} (${langText}fotoverhaal${genreText})${pubText}`;
}

/**
 * Generates a clean, rich 140-160 character meta description for series pages.
 */
export function generateCleanDescription(series: SeriesSeoInfo): string {
  const desc = (series.description || "").replace(/\s+/g, " ").trim();
  
  // Check if description is a generic placeholder or short snippet
  const isGeneric = /^gewilde suid-afrikaanse fotoverhaal-reeks/i.test(desc);
  const isSnippet = /^\d+\.\s+/.test(desc) || desc.length < 95;
  
  if (!isGeneric && !isSnippet && desc.length >= 95) {
    if (desc.length <= 158) {
      return desc;
    }
    // Truncate cleanly at word boundary
    const truncated = desc.slice(0, 155);
    const lastSpace = truncated.lastIndexOf(" ");
    return (lastSpace > 115 ? truncated.slice(0, lastSpace) : truncated) + "...";
  }

  // Generate a rich, structured and unique description
  const total = series.total_covers && series.total_covers > 0 ? `${series.total_covers} ` : "";
  const coversText = series.total_covers === 1 ? "voorblad" : "voorblaaie";
  const pub = series.publisher ? `, uitgegee deur ${series.publisher}` : "";
  const genre = series.genre || "Africana Pulp";
  const lang = series.language || "Afrikaans";
  return `Verken die Suid-Afrikaanse fotoverhaal-reeks ${series.title} (${genre}, ${lang})${pub}. Argiefrekord met ${total}${coversText} en historiese agtergrond (1960–1985).`;
}

/**
 * Returns the series' original historical description and, where available,
 * a concise bibliographic note derived strictly from this series' own data
 * (avoiding repeated boilerplate paragraphs across pages).
 */
export function getSeriesContextualParagraphs(series: SeriesSeoInfo & {
  aliases?: string[];
  format?: string;
  issues?: Array<{ number?: number; title?: string }>;
}): string[] {
  const paragraphs: string[] = [];
  const rawDesc = (series.description || "").trim();

  if (rawDesc.length > 0) {
    const customParts = rawDesc.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
    paragraphs.push(...customParts);
  }

  // Build a unique bibliographic snapshot only from this series' actual records
  const facts: string[] = [];
  if (series.aliases && series.aliases.length > 0) {
    facts.push(`Ook bekend as: ${series.aliases.join(", ")}.`);
  }
  const namedIssues = (series.issues || []).filter((iss) => {
    const t = (iss.title || "").trim().toLowerCase();
    return iss.number && t && t !== "geen titel" && t !== "no title";
  });
  if (namedIssues.length > 0) {
    const sample = namedIssues.slice(0, 5).map((iss) => `#${iss.number} ("${iss.title!.trim()}")`).join(", ");
    const suffix = namedIssues.length > 5 ? ` en ${namedIssues.length - 5} verdere getitelde uitgawes` : "";
    facts.push(`Geregistreerde uitgawetitels sluit in: ${sample}${suffix}.`);
  }
  if (facts.length > 0) {
    paragraphs.push(facts.join(" "));
  }

  return paragraphs;
}

