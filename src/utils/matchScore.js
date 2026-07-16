// matchScore.js
// A simple, transparent, rule-based "InternMatch Score" engine.
// No AI/ML is used — just weighted rule comparisons, as required
// by the assignment brief.
//
// Weights:
//   Skills match     -> 40%
//   Study field match -> 25%
//   Location match    -> 15%
//   Work type match    -> 10%
//   Availability match -> 10%

function normalize(str = '') {
  return str.toLowerCase().trim()
}

function skillsOverlap(studentSkills = [], requiredSkills = []) {
  if (!requiredSkills.length) return 0
  const studentSet = new Set(studentSkills.map(normalize))
  const matched = requiredSkills.filter((s) => studentSet.has(normalize(s)))
  return matched.length / requiredSkills.length
}

export function calculateMatchScore(student, internship) {
  const reasons = []

  // Skills (40%)
  const skillsRatio = skillsOverlap(student.skills || [], internship.requiredSkills || [])
  const skillsScore = skillsRatio * 40
  if (skillsRatio > 0) {
    const matchedSkills = (internship.requiredSkills || []).filter((s) =>
      (student.skills || []).map(normalize).includes(normalize(s))
    )
    reasons.push(`Your ${matchedSkills.join(', ')} skill${matchedSkills.length > 1 ? 's' : ''} match${matchedSkills.length > 1 ? '' : 'es'} this role`)
  }

  // Study field (25%)
  const fieldMatch =
    student.degree &&
    internship.category &&
    (normalize(student.degree).includes(normalize(internship.category)) ||
      normalize(internship.category).includes(normalize(student.degree)) ||
      normalize(student.major || '').includes(normalize(internship.category)))
  const fieldScore = fieldMatch ? 25 : normalize(student.degree || '').length ? 8 : 0
  if (fieldMatch) reasons.push(`Your degree matches ${internship.category}`)

  // Location (15%)
  const locationMatch =
    student.preferredLocation &&
    internship.location &&
    normalize(student.preferredLocation) === normalize(internship.location)
  const locationScore = locationMatch ? 15 : 0
  if (locationMatch) reasons.push(`Your location preference matches ${internship.location}`)

  // Work type (10%)
  const workTypeMatch =
    student.preferredWorkType &&
    internship.workType &&
    normalize(student.preferredWorkType) === normalize(internship.workType)
  const workTypeScore = workTypeMatch ? 10 : 0
  if (workTypeMatch) reasons.push(`Your work type preference matches ${internship.workType}`)

  // Availability (10%) — simple presence check for demo purposes
  const availabilityMatch = Boolean(student.availability)
  const availabilityScore = availabilityMatch ? 10 : 5
  if (availabilityMatch) reasons.push(`Your availability suits this internship's timeline`)

  const total = Math.round(skillsScore + fieldScore + locationScore + workTypeScore + availabilityScore)
  const finalScore = Math.min(100, total)

  let label = 'Low Match'
  if (finalScore >= 85) label = 'Strong Match'
  else if (finalScore >= 65) label = 'Good Match'
  else if (finalScore >= 40) label = 'Fair Match'

  if (reasons.length === 0) {
    reasons.push('Complete your profile with skills, degree and preferences to improve this match score')
  }

  return { score: finalScore, label, reasons }
}
