// aiService.js
//
// Thin wrapper around Anthropic's Messages API. This is a frontend-only demo
// project (no backend server), so requests are sent directly from the
// browser using the "anthropic-dangerous-direct-browser-access" header that
// Anthropic provides specifically for client-side / demo use. That header
// name is a deliberate warning from Anthropic: your API key is visible in
// the browser's network requests. That's an acceptable trade-off for a
// local class demo, but a real product should proxy this through a backend
// so the key is never exposed to end users.
//
// Setup: copy .env.example to .env and add your own VITE_ANTHROPIC_API_KEY.

const API_URL = "https://api.anthropic.com/v1/messages";
const MODEL = "claude-sonnet-5"; // swap for "claude-haiku-4-5-20251001" for a faster/cheaper option

function getApiKey() {
  return import.meta.env.VITE_ANTHROPIC_API_KEY;
}

export function isAIConfigured() {
  const key = getApiKey();
  return Boolean(key && key !== "your-api-key-here");
}

async function callClaude(systemPrompt, userPrompt, maxTokens = 400) {
  const apiKey = getApiKey();
  if (!isAIConfigured()) {
    throw new Error(
      "AI is not configured yet. Add your Anthropic API key to a .env file as VITE_ANTHROPIC_API_KEY (see .env.example)."
    );
  }

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true"
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: maxTokens,
      system: systemPrompt,
      messages: [{ role: "user", content: userPrompt }]
    })
  });

  if (!response.ok) {
    const errBody = await response.text().catch(() => "");
    throw new Error(`AI request failed (${response.status}): ${errBody || response.statusText}`);
  }

  const data = await response.json();
  const textBlock = data.content?.find((block) => block.type === "text");
  return textBlock?.text?.trim() || "";
}

/**
 * Turns the rule-based InternMatch reasons into a short, natural-language
 * explanation. The score itself is still calculated deterministically by
 * matchScore.js — this only makes the explanation read more naturally.
 */
export async function getAIMatchInsight(student, internship, matchResult) {
  const system =
    "You are a friendly, concise career advisor. In 2-3 sentences, explain to a student why an internship listing " +
    "is or isn't a good fit for them, based ONLY on the facts provided. Do not invent skills, experience or facts " +
    "that aren't given. Keep it warm, specific and under 60 words.";

  const user = `Student profile:
- Degree: ${student.degree || "Not specified"}
- Skills: ${(student.skills || []).join(", ") || "Not specified"}
- Preferred location: ${student.preferredLocation || "Not specified"}
- Preferred work type: ${student.preferredWorkType || "Not specified"}

Internship:
- Title: ${internship.title} at ${internship.company}
- Category: ${internship.category}
- Location: ${internship.location}
- Work type: ${internship.workType}
- Required skills: ${internship.requiredSkills.join(", ")}

Rule-based match score: ${matchResult.score}% (${matchResult.label})
Rule-based reasons: ${matchResult.reasons.join("; ")}

Write the 2-3 sentence explanation now.`;

  return callClaude(system, user, 200);
}

/**
 * Gives the student short, actionable feedback on their cover letter draft
 * for a specific internship. Returns feedback text — it does not silently
 * rewrite the student's own words.
 */
export async function getCoverLetterFeedback(coverLetter, internship) {
  const system =
    "You are a supportive university career coach reviewing a student's internship cover letter draft. " +
    "Give 2-4 short, specific, actionable bullet points to improve it. Be encouraging but honest. " +
    "Do not rewrite the whole letter — just the improvement points. Keep the whole reply under 100 words.";

  const user = `Internship: ${internship.title} at ${internship.company}
Required skills: ${internship.requiredSkills.join(", ")}

Student's cover letter draft:
"""
${coverLetter}
"""

Give your feedback now.`;

  return callClaude(system, user, 300);
}
