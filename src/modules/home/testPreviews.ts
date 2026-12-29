import { testsList } from "../tests/config/testCatalog"

// В свёрнутом списке остаются три теста. Для остальных сохраняем порядок каталога.
const featured = ["Interests-Map", "Group-Roles", "Engineering-Thinking"]
const firstTests = featured.flatMap(name => testsList.filter(test => test.name === name))

export const previewCount = firstTests.length
export const testPreviews = [
    ...firstTests,
    ...testsList.filter(test => !featured.includes(test.name)),
]

const durations = testPreviews.map(test => test.time)
export const timeRange = [Math.min(...durations), Math.max(...durations)].join("–")
