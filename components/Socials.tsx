import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";

export default function Socials() {
  return (
    <div className="social-grid">
      {site.profiles.map(({ label, href, icon: Icon }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer">
          <span className="social-icon"><Icon size={20} aria-hidden="true" /></span>
          <span><strong>{label}</strong><small>@0xheycat</small></span>
          <ArrowUpRight className="social-arrow" size={18} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
