export type StaticProject = {
  name: string;
  status: 'building' | 'live' | 'research';
  description: string;
};

export const projects: StaticProject[] = [
  {
    name: 'HeyCatLabs',
    status: 'building',
    description: 'Personal developer hub for 0xheycat projects, experiments, and public identity.',
  },
  {
    name: 'Purr Verify MCP',
    status: 'live',
    description: 'Runtime verification workflow for agent-driven repository work.',
  },
  {
    name: 'Purr GitHub MCP',
    status: 'live',
    description: 'GitHub repository operations layer for safe agent execution.',
  },
];

export default projects;
