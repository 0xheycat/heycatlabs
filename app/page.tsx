import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Navbar from '@/components/Navbar';
import Socials from '@/components/Socials';

export default function Home(){
 return <main className="mx-auto max-w-5xl px-6"><Navbar/><Hero/><section id="projects"><Projects/></section><section className="py-12"><Socials/></section></main>;
}
