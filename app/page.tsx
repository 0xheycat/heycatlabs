import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main>
      <ThemeToggle />
      <Hero />
      <Projects />
    </main>
  );
}
