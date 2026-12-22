import { OGImageRoute } from 'astro-og-canvas';
import { getCollection } from 'astro:content';

import { selectPosts } from '@/lib/posts';
import { SITE } from '@/lib/site';

interface OgPage {
  title: string;
  description: string;
}

const posts = selectPosts(await getCollection('writing'), { isProd: true });
const projects = await getCollection('projects');

const pages: Record<string, OgPage> = {
  home: { title: SITE.name, description: 'AI, software development, and design.' },
  writing: { title: 'Writing', description: 'Guides, not hot takes.' },
  projects: { title: 'Projects', description: 'Things built, with notes on how and why.' },
  about: { title: 'About', description: 'Amin Boulouma — AI, software development, and design.' },
  resume: {
    title: 'Resume',
    description: 'Backend, data engineering and full-stack work, with over 9 years of experience.',
  },
};

for (const post of posts) {
  pages[`writing/${post.id}`] = {
    title: post.data.title,
    description: post.data.description,
  };
}

for (const project of projects) {
  pages[`projects/${project.id}`] = {
    title: project.data.title,
    description: project.data.summary,
  };
}

export const { getStaticPaths, GET } = await OGImageRoute({
  pages,
  getImageOptions: (_path, page) => ({
    title: page.title,
    description: page.description,
    bgGradient: [[6, 6, 10]],
    border: { color: [139, 92, 246], width: 12, side: 'inline-start' },
    padding: 76,
    fonts: ['./src/assets/fonts/InstrumentSerif-Regular.ttf'],
    font: {
      title: { families: ['Instrument Serif'], color: [230, 227, 240], size: 66, weight: 'Normal' },
      description: {
        families: ['Instrument Serif'],
        color: [139, 135, 163],
        size: 34,
        weight: 'Normal',
      },
    },
  }),
});
