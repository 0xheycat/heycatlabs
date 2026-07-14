import { Blocks, Bot, Code2, Github, Radio, Twitter } from "lucide-react";

export const site = {
  name: "0xheycat",
  title: "Developer tools, agent infrastructure, and onchain experiments.",
  description:
    "Independent developer building MCP infrastructure, automation systems, developer tooling, and practical onchain products.",
  profiles: [
    { label: "GitHub", href: "https://github.com/0xheycat", icon: Github },
    { label: "X", href: "https://x.com/0xheycat", icon: Twitter },
    { label: "Farcaster", href: "https://warpcast.com/0xheycat", icon: Radio },
  ],
  capabilities: [
    {
      title: "Agent infrastructure",
      description:
        "MCP servers and execution workflows that let agents inspect, build, verify, and ship real work.",
      icon: Bot,
    },
    {
      title: "Product engineering",
      description:
        "Focused interfaces and dependable systems built around what users actually need to complete.",
      icon: Code2,
    },
    {
      title: "Onchain experiments",
      description:
        "Wallet-native utilities, data products, and open experiments across crypto ecosystems.",
      icon: Blocks,
    },
  ],
};
