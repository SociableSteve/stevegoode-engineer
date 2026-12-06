const sites = {
  ai: {
    domain: 'ai',
    name: 'Steve Goode / AI',
    url: 'https://stevegoode.ai',
    subject: 'AI effectiveness',
    description: 'Practical approaches to using AI effectively in engineering.',
  },
  engineer: {
    domain: 'engineer',
    name: 'Steve Goode / Engineering',
    url: 'https://stevegoode.engineer',
    subject: 'Engineering leadership',
    description:
      'Practical guidance on software engineering and engineering leadership.',
  },
} as const;

export function getSite(domain: string) {
  if (domain !== 'ai' && domain !== 'engineer')
    throw new Error('Unknown website domain');
  return sites[domain];
}
