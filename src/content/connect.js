import { links } from './links';

export const connectContent = {
  timezone: 'India Standard Time (UTC+05:30)',
  emailSubject: 'Hi Rakesh, found you via your portfolio',
  githubHandle: '@r35824981-creator',
  githubUrl: links.github,
  email: links.email,
  linkedin: links.linkedin,
  resumePdf: links.resumePdf,
  ways: [
    {
      id: 'build-together',
      title: 'Build something together',
      description:
        'Got a small project idea and want a partner? Tell me what you need.',
    },
    {
      id: 'review-code',
      title: 'Review my code',
      description:
        "I'm still learning. If you see something I could do better in a repo, say so.",
    },
    {
      id: 'pair-study',
      title: 'Pair or study together',
      description:
        "Working through something in React, Laravel, or Python? Let's do it together.",
    },
    {
      id: 'dev-scene',
      title: 'Talk about the dev scene',
      description:
        "Student in Odisha, building in public? I'd like to compare notes.",
    },
    {
      id: 'say-hi',
      title: 'Say hi',
      description: 'No reason needed.',
    },
  ],
};
