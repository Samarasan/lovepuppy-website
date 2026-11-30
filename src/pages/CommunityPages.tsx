import { ArrowRight, ArrowUpRight, Dna, HeartHandshake } from 'lucide-react';
import {
  aboutContent,
  disclaimers,
  journalArticles,
  productNotice,
  products,
  vetContent,
} from '../content/lovepuppy';
import { CallToAction } from '../components/CallToAction';
import { EnquiryForm } from '../components/EnquiryForm';
import {
  BorderedList,
  ButtonLink,
  Callout,
  PageIntro,
  PageLink,
  ReferenceList,
  SectionIntro,
} from '../components/Primitives';
import { Reveal } from '../components/Reveal';
import { SequenceNumber } from '../components/SequenceNumber';

type SelectedDetail = {
  product?: string;
  article?: string;
};

export function ProductsPage({ product: selectedProduct }: SelectedDetail) {
  const activeProduct = products.find((item) => item.slug === selectedProduct);

  return (
    <>
      <PageIntro
        eyebrow="PRODUCTS"
        title="Thoughtful Wellness. Inspired by Science."
        body="Every dog deserves care that considers their individual needs. Explore the LovePuppy wellness range, developed around canine gut health and nutritional support."
      />
      <section className="section section--surface section--tight">
        <div className="container">
          <div className="product-grid">
            {products.map((product, index) => (
              <Reveal key={product.slug} delay={index * 0.04}>
                <PageLink className="product-card" to={product.slug}>
                  <span className="product-card__status">In development</span>
                  <span className="product-card__mark" aria-hidden="true">{product.name.replace('LovePuppy ', '').slice(0, 1)}</span>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <span className="product-card__bottom">
                    <span>View details</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </PageLink>
              </Reveal>
            ))}
          </div>
          <Callout tone="cream">
            <p>{productNotice}</p>
          </Callout>

          {activeProduct && (
            <Reveal>
              <article className="product-detail" aria-live="polite">
                <div className="product-detail__symbol" aria-hidden="true">
                  {activeProduct.name.replace('LovePuppy ', '').slice(0, 1)}
                </div>
                <div className="product-detail__copy">
                  <span className="pill">In development · by GeneAura</span>
                  <h3>{activeProduct.name}</h3>
                  <p>{activeProduct.description}</p>
                  <p>{productNotice}</p>
                  <PageLink className="product-detail__close" to="products">
                    Back to the range <ArrowRight size={15} aria-hidden="true" />
                  </PageLink>
                </div>
              </article>
            </Reveal>
          )}
        </div>
      </section>
      <CallToAction
        title="Understanding is just the beginning."
        body="LovePuppy is being built as a complete canine gut wellness platform."
        primary={{ label: 'Explore the Gut Test', page: 'gut-test' }}
        secondary={{ label: 'Discover Our Science', page: 'science' }}
      />
    </>
  );
}

export function JournalPage({ article: selectedArticle }: SelectedDetail) {
  const activeArticle = journalArticles.find((item) => item.slug === selectedArticle);

  return (
    <>
      <PageIntro
        eyebrow="GUT HEALTH JOURNAL"
        title="Gut Science, in Plain Language."
        body="Articles for dog parents on the canine gut microbiome, nutrition and everyday digestive wellness."
      />
      <section className="section section--surface section--tight">
        <div className="container">
          <div className="journal-grid">
            {journalArticles.map((article, index) => (
              <Reveal key={article.slug} delay={(index % 2) * 0.04}>
                <PageLink className="journal-card" to={article.slug}>
                  <SequenceNumber className="journal-card__index">{String(index + 1).padStart(2, '0')}</SequenceNumber>
                  <span>
                    <h3>{article.title}</h3>
                    <p>{article.summary}</p>
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </PageLink>
              </Reveal>
            ))}
          </div>
          {activeArticle && (
            <Reveal>
              <article className="detail-panel" aria-live="polite">
                <p className="eyebrow">GUT HEALTH JOURNAL</p>
                <h2>{activeArticle.title}</h2>
                <p className="detail-panel__summary">{activeArticle.summary}</p>
                <p className="small-note">This journal topic is part of LovePuppy's plain-language guide to the canine gut microbiome.</p>
                <div className="detail-panel__actions">
                  <ButtonLink to="microbes" variant="text">Meet the Microbes</ButtonLink>
                  <ButtonLink to="science" variant="text">Read Our Science</ButtonLink>
                  <PageLink className="product-detail__close" to="journal">
                    Back to journal <ArrowRight size={15} aria-hidden="true" />
                  </PageLink>
                </div>
              </article>
            </Reveal>
          )}
        </div>
      </section>
      <CallToAction
        title="Curiosity is a good place to start."
        primary={{ label: 'Explore Gut Testing', page: 'gut-test' }}
        secondary={{ label: 'Read the Research', page: 'research' }}
      />
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="ABOUT LOVEPUPPY"
        title="A Little More Science. A Lot More Love."
        body={aboutContent.intro}
      />
      <section className="section section--surface section--tight">
        <div className="container two-column">
          <div>
            <SectionIntro eyebrow="OUR STORY" title="Understanding is another way to show love." />
            {aboutContent.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <Reveal className="image-panel image-panel--logo">
            <img src="/assets/lovepuppy-logo.png" alt="LovePuppy puppy and DNA emblem" width="768" height="768" loading="lazy" />
            <span className="image-panel__caption">More than love. It&apos;s science.</span>
          </Reveal>
        </div>
      </section>
      <section className="section section--green">
        <div className="container statement-grid">
          <Reveal className="statement">
            <p className="eyebrow">OUR MISSION</p>
            <h2>{aboutContent.mission}</h2>
          </Reveal>
          <Reveal className="statement">
            <p className="eyebrow">OUR VISION</p>
            <h2>{aboutContent.vision}</h2>
          </Reveal>
        </div>
      </section>
      <section className="section section--paper">
        <div className="container two-column">
          <div>
            <SectionIntro eyebrow="ABOUT GENEAURA" title="The Genomics Company Behind LovePuppy." />
          </div>
          <div className="geneaura-copy">
            <Dna size={30} aria-hidden="true" />
            {aboutContent.geneAura.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <p className="small-note">All samples are processed in NABL-accredited laboratories.</p>
          </div>
        </div>
      </section>
      <section className="section section--surface">
        <div className="container two-column">
          <div>
            <SectionIntro eyebrow="THE SCIENTIST BEHIND THE SCIENCE" title={aboutContent.founder.name} />
            <p>{aboutContent.founder.intro}</p>
          </div>
          <div>
            <BorderedList items={aboutContent.founder.credentials} />
          </div>
        </div>
      </section>
      <section className="section section--gold">
        <div className="container">
          <SectionIntro eyebrow="HOW WE ARE DIFFERENT" title="Built by Genomics People, for Dog People." />
          <div className="feature-grid feature-grid--three">
            {aboutContent.differences.map((item, index) => (
              <Reveal className="feature-card" key={item.title}>
                <SequenceNumber className="feature-card__index">0{index + 1} · {item.label}</SequenceNumber>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CallToAction
        title="Join us in making canine gut health more understandable."
        primary={{ label: 'Explore Gut Testing', page: 'gut-test' }}
        secondary={{ label: 'Contact LovePuppy', page: 'contact' }}
      />
    </>
  );
}

export function VeterinarianPage() {
  return (
    <>
      <PageIntro
        eyebrow="FOR VETERINARIANS"
        title="Let's Bring Better Gut Insights Into Canine Wellness."
        body={vetContent.intro.join(' ')}
      />
      <section className="section section--surface section--tight">
        <div className="container">
          <SectionIntro
            eyebrow="THE EVIDENCE IN BRIEF"
            title="What the Canine Literature Supports."
            body="A short summary for clinicians, drawn from peer-reviewed work. Reference numbers link to the list at the end of this page."
          />
          <div className="feature-grid feature-grid--two">
            {vetContent.evidence.map((item) => (
              <Reveal className="feature-card" key={item.title}>
                <span className="feature-card__index">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--green">
        <div className="container two-column">
          <div>
            <SectionIntro eyebrow="A PUBLISHED REFERENCE POINT" title={vetContent.index.title} light />
            <p>{vetContent.index.body}</p>
            <Callout tone="cream"><p>{vetContent.index.note}</p></Callout>
          </div>
          <div className="vet-stat-grid">
            {vetContent.index.stats.map((item) => (
              <Reveal className="vet-stat" key={item.figure}>
                <strong>{item.figure}</strong>
                <span>{item.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--gold">
        <div className="container two-column">
          <div>
            <SectionIntro eyebrow="CONTEXT WORTH RECORDING" title="A sample is one moment in time." />
            <BorderedList items={vetContent.context} />
          </div>
          <div>
            <SectionIntro eyebrow="LIMITS WE ASK YOU TO KEEP IN MIND" title="Interpret the whole clinical picture." />
            <BorderedList items={vetContent.limits} />
          </div>
        </div>
      </section>
      <section className="section section--surface">
        <div className="container two-column">
          <div>
            <SectionIntro eyebrow="WORKING TOGETHER" title="How We Support Your Practice." />
            <BorderedList items={vetContent.workflow} />
          </div>
          <div>
            <Callout>
              <p>{vetContent.method}</p>
              <ButtonLink to="report" variant="text">See what the report contains</ButtonLink>
            </Callout>
            <p className="small-note">{disclaimers.science}</p>
            <ButtonLink to="contact">Partner With LovePuppy</ButtonLink>
          </div>
        </div>
        <div className="container"><ReferenceList /></div>
      </section>
      <CallToAction
        title="Let's build a thoughtful conversation around gut health."
        primary={{ label: 'Partner With LovePuppy', page: 'contact' }}
        secondary={{ label: 'Meet the Microbes', page: 'microbes' }}
      />
    </>
  );
}

export function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="CONTACT US"
        title="We'd Love to Hear From You."
        body="Questions about the Gut Microbiome Test, our products or partnerships? Send us a message."
      />
      <section className="section section--surface section--tight">
        <div className="container form-layout">
          <aside className="form-layout__aside contact-card">
            <div className="contact-card__icon"><HeartHandshake size={26} aria-hidden="true" /></div>
            <p className="eyebrow">LOVEPUPPY</p>
            <h2>A canine gut wellness initiative by GeneAura Private Limited.</h2>
            <p>For a test enquiry about a specific dog, the Gut Test enquiry form asks for the details we need.</p>
            <ButtonLink to="gut-test#enquire" variant="text">Gut Test enquiry form</ButtonLink>
          </aside>
          <div>
            <EnquiryForm kind="contact" />
          </div>
        </div>
      </section>
    </>
  );
}
