import { siteConfig } from "@/data/portfolio";

export default function About() {
  return <section id="about" data-surface="dark" className="profile-note">
    <h2>About</h2>
    <div><p>I’m <span data-copyable>{siteConfig.name}</span>, a Junior Full-Stack Developer based in Karachi. {siteConfig.description}</p>
      <p>{siteConfig.intro}</p></div>
  </section>;
}
