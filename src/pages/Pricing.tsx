import { CheckCircle2 } from "lucide-react";
import Accordion from "../components/ui/Accordion";
import Button from "../components/ui/Button";
import PageHero from "../components/ui/PageHero";
import ScrollReveal from "../components/ui/ScrollReveal";
import SectionHeader from "../components/ui/SectionHeader";
import { faqItems, media, packages } from "../data/siteData";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Pricing() {
  usePageTitle("Pricing");

  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Flexible rental packages with premium support built in."
        text="Choose daily, weekly, monthly, or corporate plans with transparent terms and route-ready inclusions."
        image={media.bikesHero}
      />
      <section className="section">
        <div className="container packageGrid packageGridWide">
          {packages.map((plan, index) => (
            <ScrollReveal className={`packageCard package-${plan.accent}`} delay={index * 0.05} key={plan.name}>
              <div>
                <span>{plan.name}</span>
                <h2>{plan.price}</h2>
                <p>{plan.frequency}</p>
              </div>
              <p>{plan.description}</p>
              <ul>
                {plan.features.map((feature) => <li key={feature}><CheckCircle2 aria-hidden="true" /> {feature}</li>)}
              </ul>
              <Button to="/book-bike" variant={index === 1 ? "secondary" : "outline"}>Book This Plan</Button>
            </ScrollReveal>
          ))}
        </div>
      </section>
      <section className="section sectionAlt">
        <div className="container splitSection splitSectionNarrow">
          <SectionHeader
            align="left"
            eyebrow="Pricing Notes"
            title="Clear terms before every ride."
            text="Deposits, insurance options, route limits, and return windows are confirmed by the ride desk before payment collection."
          />
          <Accordion items={faqItems.slice(0, 4)} />
        </div>
      </section>
    </>
  );
}