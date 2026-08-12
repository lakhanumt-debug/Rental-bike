import { achievements, media, supportHighlights, teamMembers, timeline } from "../data/siteData";
import { usePageTitle } from "../hooks/usePageTitle";
import PageHero from "../components/ui/PageHero";
import ScrollReveal from "../components/ui/ScrollReveal";
import SectionHeader from "../components/ui/SectionHeader";
import Button from "../components/ui/Button";

export default function About() {
  usePageTitle("About");

  return (
    <>
      <PageHero
        eyebrow="About"
        title="A premium mobility company built around trust."
        text="Rental Point blends luxury fleet presentation, serious maintenance discipline, and human ride support for a better rental model."
        image={media.aboutHero}
      />
      <section className="section">
        <div className="container missionGrid">
          <ScrollReveal className="missionPanel">
            <p className="eyebrow">Mission</p>
            <h2>Make premium riding accessible without compromising safety.</h2>
            <p>We create rental experiences that feel effortless for first-time city riders, confident tourers, hospitality partners, and corporate teams.</p>
          </ScrollReveal>
          <ScrollReveal className="missionPanel missionPanelDark" delay={0.08}>
            <p className="eyebrow eyebrowLight">Vision</p>
            <h2>Build the most trusted connected bike rental network.</h2>
            <p>Our fleet, booking data, GPS workflows, and service systems are designed to connect with backend operations as the business scales.</p>
          </ScrollReveal>
        </div>
      </section>
      <section className="section sectionAlt">
        <div className="container splitSection">
          <SectionHeader align="left" eyebrow="Journey" title="From a boutique garage to a managed fleet platform." />
          <div className="journeyList">
            {timeline.map((item) => (
              <ScrollReveal className="journeyItem" key={item.year}>
                <span>{item.year}</span>
                <p>{item.title}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Achievements" title="Operational quality you can measure." />
          <div className="achievementGrid">
            {achievements.map((achievement, index) => (
              <ScrollReveal className="achievementBlock" delay={index * 0.05} key={achievement.label}>
                <strong>{achievement.value}</strong>
                <span>{achievement.label}</span>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section sectionDark teamSection">
        <div className="container teamGrid">
          <ScrollReveal className="teamImage">
            <img src={media.team} alt="Rental Point service team with premium motorcycles" loading="lazy" />
          </ScrollReveal>
          <ScrollReveal className="teamCopy" delay={0.08}>
            <p className="eyebrow eyebrowLight">Team</p>
            <h2>Operations experts, fleet technicians, and rider hosts.</h2>
            <p>Our team is structured for reliability first: verified handovers, mechanical checks, route-aware support, and clean escalation paths.</p>
            <div className="teamList">
              {teamMembers.map((member) => (
                <div key={member.name}>
                  <strong>{member.name}</strong>
                  <span>{member.role}</span>
                </div>
              ))}
            </div>
            <Button to="/contact" variant="secondary">Meet the Ride Desk</Button>
          </ScrollReveal>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Fleet" title="Built to support riders and business partners." />
          <div className="supportGrid">
            {supportHighlights.map((item) => {
              const Icon = item.icon;

              return (
                <div className="supportBadge" key={item.title}>
                  <Icon aria-hidden="true" />
                  <span>{item.title}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}