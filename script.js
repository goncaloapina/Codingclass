const facultyData = [
  {
    name: "Prof. Ashwin Malshe",
    campus: "Paris",
    profileSummary:
      "Marketing strategy, digital transformation, B2B sales, analytics-driven decision-making.",
    publicationTopics: [
      "digital marketing",
      "marketing analytics",
      "B2B sales",
      "customer insights",
      "salesforce effectiveness"
    ],
    profileUrl: "https://escp.eu"
  },
  {
    name: "Prof. Lars-Hendrik Röller",
    campus: "Berlin",
    profileSummary:
      "Industrial organization, competition economics, digital markets and regulation, public policy.",
    publicationTopics: [
      "competition policy",
      "digital platforms",
      "market power",
      "antitrust",
      "industrial economics"
    ],
    profileUrl: "https://escp.eu"
  },
  {
    name: "Prof. Marie Taillard",
    campus: "London",
    profileSummary:
      "Brand strategy, consumer behavior, luxury and sustainability communication.",
    publicationTopics: [
      "consumer behavior",
      "branding",
      "luxury marketing",
      "sustainability communication",
      "customer perception"
    ],
    profileUrl: "https://escp.eu"
  },
  {
    name: "Prof. Frédéric Godart",
    campus: "Paris",
    profileSummary:
      "Innovation, creative industries, social networks in organizations, luxury and fashion business.",
    publicationTopics: [
      "innovation",
      "social networks",
      "creative industries",
      "fashion business",
      "organizational sociology"
    ],
    profileUrl: "https://escp.eu"
  },
  {
    name: "Prof. David Slusky",
    campus: "Madrid",
    profileSummary:
      "Corporate finance, private equity, valuation, ESG integration in investment decisions.",
    publicationTopics: [
      "private equity",
      "corporate finance",
      "valuation",
      "ESG investing",
      "investment performance"
    ],
    profileUrl: "https://escp.eu"
  },
  {
    name: "Prof. Véronique Tran",
    campus: "Paris",
    profileSummary:
      "Sustainability strategy, stakeholder management, CSR implementation and impact measurement.",
    publicationTopics: [
      "sustainability",
      "CSR",
      "ESG metrics",
      "stakeholder management",
      "social impact"
    ],
    profileUrl: "https://escp.eu"
  }
];

const stopWords = new Set([
  "the",
  "and",
  "for",
  "with",
  "from",
  "that",
  "this",
  "into",
  "about",
  "using",
  "impact",
  "study",
  "analysis",
  "business",
  "thesis"
]);

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractKeywords(topic) {
  return [...new Set(normalize(topic).split(" ").filter((word) => word.length > 2 && !stopWords.has(word)))];
}

function getMatchResult(topic, preferredCampus) {
  const keywords = extractKeywords(topic);

  return facultyData
    .map((faculty) => {
      const context = normalize(`${faculty.profileSummary} ${faculty.publicationTopics.join(" ")}`);

      const keywordHits = keywords.filter((keyword) => context.includes(keyword));
      const topicScore = keywords.length ? keywordHits.length / keywords.length : 0;
      const campusScore = preferredCampus && faculty.campus === preferredCampus ? 0.2 : 0;
      const combinedScore = Math.min(1, topicScore + campusScore);

      const confidenceLabel =
        combinedScore >= 0.75 ? "High" : combinedScore >= 0.45 ? "Medium" : "Low";

      const explanationParts = [];

      if (keywordHits.length > 0) {
        explanationParts.push(
          `Matches key terms: ${keywordHits.slice(0, 4).join(", ")}${keywordHits.length > 4 ? "…" : ""}.`
        );
      } else {
        explanationParts.push("No direct keyword overlap found; suggested based on broader field proximity.");
      }

      if (preferredCampus && faculty.campus === preferredCampus) {
        explanationParts.push(`Campus preference matched (${preferredCampus}).`);
      }

      explanationParts.push(`Relevant areas: ${faculty.publicationTopics.slice(0, 3).join(", ")}.`);

      return {
        ...faculty,
        score: combinedScore,
        confidence: confidenceLabel,
        explanation: explanationParts.join(" ")
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

function renderResults(matches) {
  const resultContainer = document.getElementById("results");

  if (!matches.length) {
    resultContainer.innerHTML = "<p>No matches found.</p>";
    return;
  }

  resultContainer.innerHTML = matches
    .map(
      (match, index) => `
      <article class="result-card">
        <h3>${index + 1}. ${match.name}</h3>
        <p class="meta">Campus: ${match.campus} · <a href="${match.profileUrl}" target="_blank" rel="noopener noreferrer">Public profile</a></p>
        <span class="confidence">Confidence: ${match.confidence}</span>
        <p class="explanation">${match.explanation}</p>
      </article>
    `
    )
    .join("");
}

document.getElementById("matcher-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const topic = document.getElementById("topic").value;
  const campus = document.getElementById("campus").value;

  const matches = getMatchResult(topic, campus);
  renderResults(matches);
});
