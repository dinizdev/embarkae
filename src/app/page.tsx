import Hero from "@/components/site/hero";
import FeatureCards from "@/components/site/feature-cards";
import FAQ from "@/components/site/faq";
import CtaForm from "@/components/site/cta-form";

export default function Page() {
  return (
    <div>
      <Hero />
      <section className="container py-16">
        <FeatureCards />
      </section>
      <section className="container py-16">
        <CtaForm />
      </section>
      <section className="container py-16">
        <FAQ />
      </section>
    </div>
  );
}
