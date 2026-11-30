import { ArrowRight } from 'lucide-react';
import {
  microbesContent,
  researchStudies,
  scienceContent,
} from '../content/lovepuppy';
import { CallToAction } from '../components/CallToAction';
import {
  BorderedList,
  ButtonLink,
  Callout,
  PageIntro,
  ReferenceList,
  SectionIntro,
} from '../components/Primitives';
import { Reveal } from '../components/Reveal';
import { SequenceNumber } from '../components/SequenceNumber';

export function SciencePage() {
  return (
    <>
      <PageIntro
        eyebrow="OUR SCIENCE"
        title="Behind Every Wag Is a World of Biology."
        body={scienceContent.intro.join(' ')}
      />

      <section className="section section--surface section--tight">
        <div className="container">
          <SectionIntro
            eyebrow="HOW WE WORK"
            title="From Sample to Understanding."
            body="A gut microbiome test is a DNA test. It does not look at your dog's own genes. It reads the genetic material of the microbes in a stool sample to find out which ones are present and in what proportions."
          />
          <div className="numbered-grid">
            {scienceContent.process.map((item, index) => (
              <Reveal className="numbered-item" key={item.title}>
                <SequenceNumber className="numbered-item__number">0{index + 1}</SequenceNumber>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="reference-strip" aria-label="Laboratory workflow">
            <span>NABL-accredited laboratories</span>
            <span>In-house bioinformatics</span>
            <span>Canine research interpretation</span>
          </div>
        </div>
      </section>

      <section className="section section--green">
        <div className="container">
          <SectionIntro
            eyebrow="THE SCIENCE BEHIND THE REPORT"
            title="Six Questions Behind Every Microbiome Report."
            body="Reference numbers link to the published papers listed at the end of this page."
            light
          />
          <div className="feature-grid feature-grid--two">
            {scienceContent.questions.map((item, index) => (
              <Reveal className="feature-card" key={item.category} delay={(index % 2) * 0.05}>
                <span className="feature-card__index">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--gold">
        <div className="container two-column">
          <div>
            <SectionIntro eyebrow="WHAT A MICROBIOME TEST CAN SHOW" title="A view of the sample, within its limits." />
            <BorderedList items={scienceContent.show} />
          </div>
          <div>
            <SectionIntro eyebrow="WHAT IT DOES NOT DO" title="Insights are not a diagnosis." />
            <BorderedList items={scienceContent.notShow} />
            <Callout>
              <p>Microbiome insights, nutritional support and veterinary diagnosis are three different things. Your veterinarian remains the right person for diagnosis and treatment.</p>
            </Callout>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container">
          <SectionIntro
            eyebrow="WHY LOVEPUPPY"
            title="Six Reasons the Science Is Different Here."
          />
          <div className="feature-grid feature-grid--three">
            {scienceContent.reasons.map((item, index) => (
              <Reveal className="feature-card" key={item.title}>
                <SequenceNumber className="feature-card__index">0{index + 1}</SequenceNumber>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="section__footer">
            <p>More than a test kit: a report dog parents can read, a canine gut knowledge library and a veterinary partnership programme.</p>
            <ButtonLink to="gut-test" variant="text">Explore Gut Testing</ButtonLink>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container two-column">
          <SectionIntro eyebrow="WORDS YOU WILL SEE" title="A Short Glossary." />
          <div className="accordion-list">
            {scienceContent.glossary.map((item) => (
              <details key={item.term}>
                <summary>{item.term}</summary>
                <p>{item.text}</p>
              </details>
            ))}
          </div>
        </div>
        <div className="container">
          <ReferenceList />
        </div>
      </section>

      <CallToAction
        title="Good science begins with good questions."
        primary={{ label: 'Meet the Microbes', page: 'microbes' }}
        secondary={{ label: 'Research Case Studies', page: 'research' }}
      />
    </>
  );
}

export function MicrobesPage() {
  return (
    <>
      <PageIntro
        eyebrow="MEET THE MICROBES"
        title="Who Lives in Your Dog's Gut?"
        body={microbesContent.intro}
      />
      <section className="section section--surface section--tight">
        <div className="container">
          <SectionIntro eyebrow="THE BASICS" title="What, Why, Where and When." />
          <div className="feature-grid feature-grid--two">
            {microbesContent.basics.map((item) => (
              <Reveal className="feature-card" key={item.label}>
                <span className="feature-card__index">{item.label}</span>
                <h3>{item.question}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
          <p className="section-note">The five main bacterial families in the canine gut.1</p>
          <div className="taxonomy">
            {microbesContent.families.map((family) => <span key={family}>{family}</span>)}
          </div>
        </div>
      </section>

      <section className="section section--gold">
        <div className="container">
          <SectionIntro
            eyebrow="SOME WELL-STUDIED RESIDENTS"
            title="Seven Names Worth Knowing."
            body="These are bacterial groups veterinary researchers measure when comparing healthy dogs with dogs that have long-term gut disease.1,5"
          />
          <div className="microbe-grid">
            {microbesContent.species.map((species, index) => (
              <Reveal className="microbe-card" key={species.name} delay={(index % 2) * 0.04}>
                <span className="microbe-card__status">{species.status}</span>
                <h3>{species.name}</h3>
                <h4>{species.title}</h4>
                <p>{species.text}</p>
              </Reveal>
            ))}
          </div>
          <Callout>
            <p>These labels describe average patterns seen across groups of dogs in research. They do not mean a single result is good or bad for your dog. The LovePuppy report lists core species with your dog&apos;s amount and the range seen in healthy dogs.</p>
            <ButtonLink to="report" variant="text">See what the report covers</ButtonLink>
          </Callout>
        </div>
      </section>

      <section className="section section--green">
        <div className="container">
          <SectionIntro eyebrow="THROUGH LIFE" title="From First Days to Golden Years." light />
          <div className="feature-grid feature-grid--three">
            {microbesContent.lifeStages.map((stage, index) => (
              <Reveal className="feature-card" key={stage.title}>
                <SequenceNumber className="feature-card__index">0{index + 1}</SequenceNumber>
                <h3>{stage.title}</h3>
                <p>{stage.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container">
          <ReferenceList />
          <div className="section__footer">
            <p>Published veterinary research informs this guide. A microbiome report is not a diagnosis.</p>
            <ButtonLink to="research" variant="text">Read the Research Case Studies <ArrowRight size={14} /></ButtonLink>
          </div>
        </div>
      </section>
      <CallToAction
        title="Every gut has its own story."
        primary={{ label: 'Explore Gut Testing', page: 'gut-test' }}
        secondary={{ label: 'Our Science', page: 'science' }}
      />
    </>
  );
}

export function ResearchPage() {
  return (
    <>
      <PageIntro
        eyebrow="RESEARCH CASE STUDIES"
        title="What the Studies Say, in Plain Words."
        body="Five published studies that shaped what we know about the canine gut. These are independent research papers, not LovePuppy customer stories or LovePuppy test results."
      />
      <section className="section section--surface section--tight">
        <div className="container">
          <div className="study-list">
            {researchStudies.map((study) => (
              <Reveal className="study" key={study.category}>
                <span className="study__category">{study.category}</span>
                <div className="study__content">
                  <h3>{study.title}</h3>
                  <p className="study__citation">{study.citation}</p>
                  <div className="study__details">
                    <p><strong>What they did</strong>{study.what}</p>
                    <p><strong>What they found</strong>{study.found}</p>
                    <p><strong>What it means for you</strong>{study.means}</p>
                    <p><strong>Keep in mind</strong>{study.caveat}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Callout tone="cream">
            <p>LovePuppy&apos;s own case studies will be published here, with dog parents&apos; consent, once the test is in use.</p>
          </Callout>
          <ReferenceList />
        </div>
      </section>
      <section className="section section--green">
        <div className="container section__footer">
          <p>Research findings describe groups and patterns. They are not LovePuppy customer results and do not diagnose an individual dog.</p>
          <ButtonLink to="microbes">Meet the Microbes</ButtonLink>
        </div>
      </section>
    </>
  );
}
