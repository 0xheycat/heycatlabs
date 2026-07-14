const socials = [
  {name: 'GitHub', url: 'https://github.com/0xheycat'},
  {name: 'X', url: 'https://x.com/0xheycat'},
  {name: 'Farcaster', url: 'https://warpcast.com/0xheycat'}
];

export default function Socials() {
  return <div className="flex gap-4">{socials.map((item)=><a key={item.name} href={item.url}>{item.name}</a>)}</div>;
}
