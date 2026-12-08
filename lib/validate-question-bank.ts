import type { Question } from "./types"

/**
 * Runtime validation for the question bank.
 * Guards against duplicate identifiers, malformed options and invalid answer keys.
 */
export function validateQuestionBank(items: Question[]): string[] {
  const errors: string[] = []
  const ids = new Set<string>()

  for (const [index, question] of items.entries()) {
    const label = question.id || `row ${index + 1}`
    if (!question.id || ids.has(question.id)) errors.push(`Question ${label} has a missing or duplicate ID.`)
    ids.add(question.id)

    if (!question.text?.trim()) errors.push(`Question ${label} has no question text.`)
    if (!question.explanation?.trim()) errors.push(`Question ${label} has no explanation.`)
    if (!Array.isArray(question.options) || question.options.length < 2) {
      errors.push(`Question ${label} must have at least two options.`)
      continue
    }

    const values = question.options.map((option) => option.value)
    if (new Set(values).size !== values.length) errors.push(`Question ${label} has duplicate option values.`)
    if (!values.includes(question.correctAnswer)) errors.push(`Question ${label} has an answer key that is not one of its options.`)
  }

  return errors
}
