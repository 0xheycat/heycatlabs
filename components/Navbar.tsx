export default function Navbar() {
  return (
    <nav className="flex items-center justify-between py-6">
      <div className="font-semibold tracking-tight">0xheycat</div>
      <div className="flex gap-5 text-sm text-zinc-400">
        <a href="#projects">Projects</a>
        <a href="#about">About</a>
        <a href="https://github.com/0xheycat">GitHub</a>
      </div>
    </nav>
  );
}
