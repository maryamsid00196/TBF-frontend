/**
 * Named people shown on /about and linked from the Organization schema.
 * Real names, roles and profile links build trust with Google and AI assistants.
 * Leave empty to hide the section. Example entry:
 *   { name: 'Jane Doe', role: 'Founder & CEO', photo: '/team/jane.jpg', linkedin: 'https://www.linkedin.com/in/...' },
 */
export type TeamMember = { name: string; role: string; photo?: string; linkedin?: string; bio?: string }

export const TEAM: TeamMember[] = []
