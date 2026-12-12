import groupsData from './groups.json';
import eventsData from './events.json';
import councilData from './council.json';
import featuredData from './featured.json';

export interface Person {
  name: string;
  role: string;
  photo?: string;
}

export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Activity {
  title: string;
  details?: string;
  description?: string;
}

export interface Group {
  slug: string;
  name: string;
  kind: 'home-teams' | 'clubs';
  category: string;
  intro: string[];
  execom: Person[];
  members: { label: string; names: string[] }[];
  achievements: string[];
  pastEvents: (string | Activity)[];
  alumni: { label: string; names: string[] }[];
  gallery: Photo[];
  cover: Photo | null;
  galleryUrl?: string;
  links?: { label: string; href: string }[];
}

export const groups = groupsData as Group[];
export const council = councilData as Person[];
export const groupPath = (group: Group) => `/${group.kind}/${group.slug}/`;

export const directories = {
  'home-teams': {
    label: 'Home Teams',
    singular: 'Home Team',
    description: 'Explore the teams that represent NIT Calicut in dance, theatre, folk arts, quizzing, and debate.',
  },
  clubs: {
    label: 'Cultural Clubs',
    singular: 'Cultural Club',
    description: 'Discover student-led communities for the arts, adventure, literature, technology, and more.',
  },
} as const;

export const events = (eventsData as {
  id: string;
  title: string;
  date: string;
  time?: string;
  venue?: string;
  organizer?: string;
  group?: string;
  link?: string;
}[]).map((event) => {
  const group = groups.find((entry) => entry.slug === event.group);
  return {
    ...event,
    organizer: event.organizer || group?.name || 'Cultural Council',
    groupPath: group ? groupPath(group) : undefined,
  };
}).sort((a, b) => a.date.localeCompare(b.date) || (a.time ?? '').localeCompare(b.time ?? ''));

export const featuredResults = featuredData.flatMap((result) => {
  const group = groups.find((entry) => entry.slug === result.group);
  return group ? [{ ...result, group }] : [];
});
