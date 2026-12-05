import { TimelineMilestone } from '@/types';

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: '2026',
    phase: 'PHASE 01 • FOUNDING',
    title: 'KYRO IS BORN',
    subtitle: 'ESTABLISHED IN JAIPUR, RAJASTHAN',
    coordinates: 'JAIPUR, RAJASTHAN',
    description:
      'Kyro Esports is founded with a vision to build structured, disciplined competitive rosters in BGMI and Free Fire, providing local talent with dedicated support and esports coaching.',
    keyMetrics: [
      { label: 'HEADQUARTERS', value: 'JAIPUR' },
      { label: 'DIVISIONS', value: 'BGMI & FREE FIRE' },
      { label: 'STATUS', value: 'ACTIVE ROSTERS' },
    ],
    tags: ['FOUNDING', 'ROSTERS', 'JAIPUR'],
  },
  {
    year: 'NEXT',
    phase: 'PHASE 02 • GRIND',
    title: 'COMPETITIVE CIRCUIT',
    subtitle: 'OFFICIAL QUALIFIERS & TOURNAMENT SCRIMS',
    coordinates: 'BGIS • BMPS • FFIC ROADMAP',
    description:
      'Competing across tier-2/tier-1 community scrims, official tournament open qualifiers, and grinding daily match analysis to hone team chemistry and tactical coordination.',
    keyMetrics: [
      { label: 'GOAL', value: 'OFFICIAL MAJORS' },
      { label: 'DAILY FOCUS', value: 'TIER SCRIMS' },
      { label: 'APPROACH', value: 'DATA & REPLAYS' },
    ],
    tags: ['SCRIMS', 'QUALIFIERS', 'TOURNAMENTS'],
  },
  {
    year: 'NEXT',
    phase: 'PHASE 03 • CONTENT',
    title: 'CREATOR & COMMUNITY',
    subtitle: 'EXPANDING THE KYRO COMMUNITY',
    coordinates: 'COMMUNITY & CREATOR NETWORK',
    description:
      'Launching official matchday content, player streams, YouTube highlights, and hosting regular Discord custom rooms and community tournaments for fans.',
    keyMetrics: [
      { label: 'COMMUNITY', value: 'DISCORD HUB' },
      { label: 'CONTENT', value: 'MATCH HIGHLIGHTS' },
      { label: 'EVENTS', value: 'CUSTOM ROOMS' },
    ],
    tags: ['CONTENT', 'COMMUNITY', 'STREAMING'],
  },
  {
    year: 'NEXT',
    phase: 'PHASE 04 • VISION',
    title: 'NATIONAL RECOGNITION',
    subtitle: 'REPRESENTING RAJASTHAN NATIONALLY',
    coordinates: 'MAIN STAGE LAN ARENAS',
    description:
      'Aiming for main-stage LAN qualifications in major Indian championships and establishing Kyro as a permanent household name in Indian competitive gaming.',
    keyMetrics: [
      { label: 'OBJECTIVE', value: 'MAIN LAN STAGE' },
      { label: 'TALENT PIPELINE', value: 'ACADEMY ROSTER' },
      { label: 'IDENTITY', value: 'KYRO FOREVER' },
    ],
    tags: ['LAN EVENTS', 'MAJORS', 'LEGACY'],
  },
];
