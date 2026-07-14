import PageShell from '@/components/PageShell';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';

export default function Home() {
  return <PageShell><Hero /><Projects /><Experience /><Contact /></PageShell>;
}
