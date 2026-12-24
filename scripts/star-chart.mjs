// Draws the past year of GitHub contributions as a star chart and refreshes the numbers in README.md.
// Run locally: GITHUB_TOKEN=$(gh auth token) node scripts/star-chart.mjs
import { readFile, writeFile } from "node:fs/promises"
import lettering from "./lettering.json" with { type: "json" }

const LOGIN = "Gdankz"
const CENTER = { x: 612, y: 220 }
const RING = { inner: 84, gap: 15.5 }
const LABEL_RADIUS = 199

// Palettes come from the light and dark themes of github.com/Gdankz/Portfolio.
const THEMES = {
  dark: { top: "#0b1026", bottom: "#0b1026", ring: "#262f56", text: "#e9ecf8", muted: "#a6aeca", star: "#e9ecf8", accent: "#a99bff" },
  light: { top: "#cdd6ff", bottom: "#f4f5fb", ring: "#b9c2e6", text: "#141a38", muted: "#535a7b", star: "#8f82ea", accent: "#5a43d4" },
}

const query = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      restrictedContributionsCount
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date weekday contributionCount } }
      }
    }
  }
}`

const response = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` },
  body: JSON.stringify({ query, variables: { login: LOGIN } }),
})
const { data } = await response.json()
const { restrictedContributionsCount, contributionCalendar } = data.user.contributionsCollection
const { totalContributions, weeks } = contributionCalendar

const days = weeks.flatMap((week) => week.contributionDays)
const activeDays = days.filter((day) => day.contributionCount > 0)
const busiest = Math.max(...activeDays.map((day) => day.contributionCount))
const format = (number) => number.toLocaleString("en-US")

const polar = (index, radius) => {
  const angle = (index / days.length) * 2 * Math.PI - Math.PI / 2
  return [CENTER.x + radius * Math.cos(angle), CENTER.y + radius * Math.sin(angle)].map((value) => value.toFixed(1))
}

const peaks = new Map()
days.forEach((day, index) => {
  const [x, y] = polar(index, RING.inner + day.weekday * RING.gap)
  Object.assign(day, { index, x, y })
  const month = day.date.slice(0, 7)
  if (day.contributionCount > (peaks.get(month)?.contributionCount ?? 0)) peaks.set(month, day)
})
const peakDays = new Set(peaks.values())

const star = (day) => {
  if (day.contributionCount === 0) return `<circle class="quiet" cx="${day.x}" cy="${day.y}" r="1"/>`
  const radius = (1.6 + 4.6 * Math.sqrt(day.contributionCount / busiest)).toFixed(1)
  return `<circle${peakDays.has(day) ? ' class="peak"' : ""} cx="${day.x}" cy="${day.y}" r="${radius}"/>`
}

const stars = weeks
  .map((week, index) => `<g class="week" style="animation-delay:${index * 30}ms">${week.contributionDays.map(star).join("")}</g>`)
  .join("\n")

const rings = [0, 6]
  .map((weekday) => `<circle class="ring" cx="${CENTER.x}" cy="${CENTER.y}" r="${RING.inner + weekday * RING.gap}"/>`)
  .join("")

const months = days
  .filter((day) => day.date.endsWith("-01"))
  .map((day) => {
    const [x, y] = polar(day.index, LABEL_RADIUS)
    const name = new Date(day.date).toLocaleString("en-US", { month: "short", timeZone: "UTC" })
    return `<text class="month" x="${x}" y="${y}">${name}</text>`
  })
  .join("")

const total = () => {
  const size = 0.04
  const glyphs = [...format(totalContributions)].map((char) => lettering.digits[char])
  let x = CENTER.x / size - glyphs.reduce((sum, glyph) => sum + glyph.width, 0) / 2
  return glyphs
    .map((glyph) => {
      const path = `<path transform="scale(${size}) translate(${x} ${(CENTER.y + 8) / size})" d="${glyph.d}"/>`
      x += glyph.width
      return path
    })
    .join("")
}

const render = (theme) => `<svg xmlns="http://www.w3.org/2000/svg" width="840" height="440" viewBox="0 0 840 440">
<style>
text { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; fill: ${theme.muted}; }
.name { fill: ${theme.text}; }
.role { font-size: 27px; }
.month { font-size: 14px; text-anchor: middle; dominant-baseline: central; }
.unit { font-size: 14px; text-anchor: middle; }
.ring { fill: none; stroke: ${theme.ring}; }
.week { fill: ${theme.star}; animation: rise .5s ease-out backwards; }
.quiet { fill: ${theme.muted}; opacity: .45; }
.peak { fill: ${theme.accent}; }
.line { fill: none; stroke: ${theme.accent}; stroke-width: 1.5; stroke-linejoin: round; stroke-dasharray: 1; animation: trace 1.8s ease-in-out .9s backwards; }
@keyframes rise { from { opacity: 0; } }
@keyframes trace { from { stroke-dashoffset: 1; } }
@media (prefers-reduced-motion: reduce) { .week, .line { animation: none; } }
@media (max-width: 500px) { .month { font-size: 23px; } .unit { font-size: 21px; transform: translateY(6px); } .role { font-size: 32px; } }
</style>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="${theme.top}"/><stop offset="1" stop-color="${theme.bottom}"/></linearGradient>
<rect width="840" height="440" rx="12" fill="url(#sky)"/>
<g class="name">
<path transform="translate(40 180) scale(.08)" d="${lettering.name[0].d}"/>
<path transform="translate(40 258) scale(.08)" d="${lettering.name[1].d}"/>
${total()}
</g>
<text class="role" x="44" y="312">Backend and</text>
<text class="role" x="44" y="348">IoT developer</text>
<text class="unit" x="${CENTER.x}" y="${CENTER.y + 32}">contributions</text>
${rings}
${months}
<polyline class="line" pathLength="1" points="${[...peakDays].map((day) => `${day.x},${day.y}`).join(" ")}"/>
${stars}
</svg>
`

const root = new URL("../", import.meta.url)
for (const [name, theme] of Object.entries(THEMES)) {
  await writeFile(new URL(`assets/star-chart-${name}.svg`, root), render(theme))
}

const activity = `<!-- activity:start -->
> [!NOTE]
> **${format(totalContributions)} contributions** in the past year, on ${activeDays.length} active days. ${format(restrictedContributionsCount)} of them are in private repositories, so the projects below show only part of my work.
<!-- activity:end -->`

const readme = new URL("README.md", root)
const text = await readFile(readme, "utf8")
await writeFile(readme, text.replace(/<!-- activity:start -->[\s\S]*<!-- activity:end -->/, activity))
