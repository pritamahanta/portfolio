// Source: December 2026 resume snapshot. These are reported achievements, not live stats.
export const experience = {
  company: 'GeeksforGeeks',
  role: 'Member of Technical Staff Intern',
  period: 'Mar — May 2026',
  location: 'Greater Noida, India',
  description: 'Worked on algorithm review, cross-language code translation, and internal developer tooling for execution, debugging, and edge-case testing.',
  metrics: [
    { value: '50%', label: 'Less manual editorial effort' },
    { value: '<3s', label: 'Verification turnaround' },
    { value: '20+', label: 'DSA problems authored and tested' },
  ],
  impact: 'Reviewed solutions across five or more programming languages and contributed technical specifications and test cases for problems serving 50,000+ developers.',
} as const

export const featuredAchievement = {
  rank: '57th',
  name: 'ICPC Kanpur Regional',
  year: '2025',
  description: 'Onsite rank after qualifying through preliminary rounds among 3,000+ collegiate teams.',
} as const

export const achievements = [
  { rank: '51st', name: 'CodeChef Starters 159', description: 'Global rank among 10,000+ participants.' },
  { rank: '680th', name: 'Meta Hacker Cup 2025', description: 'India rank · 2,320th globally among 20,000+ competitors.' },
  { rank: '9th', name: 'Srijan 2025', description: 'ICPC-style finals at Jadavpur University, after All-India preliminaries.' },
] as const

export const programmingProfiles = [
  { name: 'Codeforces', rank: 'Specialist', href: 'https://codeforces.com/profile/perxeuss' },
  { name: 'LeetCode', rank: 'Knight', href: 'https://leetcode.com/u/pritamohanta/' },
  { name: 'CodeChef', rank: '4-Star', href: 'https://www.codechef.com/users/perxeuss' },
] as const
