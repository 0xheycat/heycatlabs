import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Socials from "@/components/Socials";
import { site } from "@/data/site";
import { getGithubProfile, getGithubRepositories } from "@/lib/github";

export const revalidate = 3600;

export default async function Home() {
  const [profile, repositories] = await Promise.all([
    getGithubProfile(),
    getGithubRepositories(),
  ]);

  const activeRepositories = repositories
    .filter((repository) => !repository.fork && !repository.archived)
    .sort((a, b) => {
      const scoreA = a.stargazers_count * 5 + new Date(a.updated_at).getTime() / 1e12;
      const scoreB = b.stargazers_count * 5 + new Date(b.updated_at).getTime() / 1e12;
      return scoreB - scoreA;
    });

  const featured = activeRepositories.slice(0, 6);
  const totalStars = activeRepositories.reduce((total, repository) => total + repository.stargazers_count, 0);

  return (
    <main>
      <div className="page-shell">
        <Navbar />
        <Hero profile={profile} stars={totalStars} />

        <section className="section" id="work">
          <div className="section-heading">
            <div><span className="section-number">01</span><p>Selected repositories</p></div>
            <h2>Work built to be used, tested, and improved.</h2>
            <p>Live public repository data from GitHub, refreshed hourly.</p>
          </div>
          <Projects repositories={featured} />
          <a className="section-link" href="https://github.com/0xheycat?tab=repositories" target="_blank" rel="noreferrer">View every public repository ↗</a>
        </section>

        <section className="section" id="capabilities">
          <div className="section-heading compact">
            <div><span className="section-number">02</span><p>Current focus</p></div>
            <h2>Building across the stack without adding unnecessary layers.</h2>
          </div>
          <div className="capability-grid">
            {site.capabilities.map(({ title, description, icon: Icon }) => (
              <article key={title}>
                <span className="capability-icon"><Icon size={22} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-copy">
            <span className="section-number">03</span>
            <p className="about-label">About</p>
            <h2>0xheycat is an independent developer focused on systems that do real work.</h2>
            <p>The projects span agent tooling, verification infrastructure, automation, web products, and onchain utilities. The common thread is simple: remove friction, keep the interface direct, and make the underlying system dependable.</p>
          </div>
          <Socials />
        </section>

        <Footer />
      </div>
    </main>
  );
}
