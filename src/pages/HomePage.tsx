import { useState } from 'react';
import { ArrowRight, Dna } from 'lucide-react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import {
  heroContent,
  homeContent,
  products,
} from '../content/lovepuppy';
import { ButtonLink, EditorialCard, PageLink, SectionIntro } from '../components/Primitives';
import { CallToAction } from '../components/CallToAction';
import { Reveal } from '../components/Reveal';
import { HeroArtwork } from '../components/HeroArtwork';
import { HomeSection } from '../components/HomeSection';
import { MicrobiomeScene, type MicrobiomeZoom } from '../components/MicrobiomeScene';
import { SequenceNumber } from '../components/SequenceNumber';

const zoomLevels = [
  { label: 'Your dog', level: 0 },
  { label: 'The gut', level: 1 },
  { label: 'The microbiome', level: 2 },
] as const;

export function HomePage() {
  const [zoom, setZoom] = useState<MicrobiomeZoom>(2);
  const reducedMotion = useReducedMotion();

  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <div className="hero__inner">
          <motion.div
            className="hero__copy"
            initial={reducedMotion ? false : 'hidden'}
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
            }}
          >
            <motion.p className="eyebrow" variants={heroLine}>
              {heroContent.eyebrow}
            </motion.p>
            <motion.h1 id="home-title" variants={heroLine}>
              They Give Us
              <br />
              Unconditional Love.
              <br />
              <em>Let&apos;s Understand</em>
              <br />
              <em>Their Health.</em>
            </motion.h1>
            {heroContent.paragraphs.map((paragraph) => (
              <motion.p key={paragraph} variants={heroLine}>{paragraph}</motion.p>
            ))}
            <motion.div className="hero__actions" variants={heroLine}>
              <ButtonLink to="gut-test">Explore Gut Testing</ButtonLink>
              <ButtonLink to="science" variant="outline">Discover Our Science</ButtonLink>
            </motion.div>
            <motion.p className="hero__signature" variants={heroLine}>{heroContent.signature}</motion.p>
            <motion.p className="hero__endorsement" variants={heroLine}>{heroContent.endorsement}</motion.p>
          </motion.div>

          <HeroArtwork />
        </div>
      </section>

      <HomeSection className="section section--surface">
        <div className="container two-column">
          <SectionIntro
            eyebrow={homeContent.gut.eyebrow}
            title={homeContent.gut.title}
            body={homeContent.gut.paragraphs.join(' ')}
            direction="left"
          />
          <Reveal direction="right" delay={0.08}>
            <p className="list-intro"><strong>Understanding it can help dog parents and veterinary professionals explore:</strong></p>
            <ul className="check-list">
              {homeContent.gut.list.map((item, index) => (
                <motion.li
                  key={item}
                  initial={reducedMotion ? false : { opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                >
                  {item}
                </motion.li>
              ))}
            </ul>
            <ButtonLink to="science" variant="text">Understand the Gut Microbiome</ButtonLink>
          </Reveal>
        </div>
      </HomeSection>

      <HomeSection className="section section--green">
        <div className="container two-column two-column--reverse">
          <Reveal className="micro-world" direction="open">
            <MicrobiomeScene zoom={zoom} />
          </Reveal>
          <div className="micro-world__copy">
            <SectionIntro
              eyebrow={homeContent.microbiome.eyebrow}
              title={homeContent.microbiome.title}
              body={homeContent.microbiome.paragraphs.join(' ')}
              light
              direction="right"
            />
            <Reveal direction="right" delay={0.1}>
              <div className="zoom-control" role="group" aria-label="Zoom level">
                {zoomLevels.map(({ label, level }) => (
                  <button
                    type="button"
                    aria-pressed={zoom === level}
                    onClick={() => setZoom(level)}
                    key={label}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="micro-world__links">
                <ButtonLink to="microbes" variant="text">Meet the Microbes</ButtonLink>
                <ButtonLink to="research" variant="text">Research Case Studies</ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </HomeSection>

      <HomeSection className="section section--paper">
        <div className="container two-column">
          <div>
            <SectionIntro
              eyebrow={homeContent.test.eyebrow}
              title={homeContent.test.title}
              body={homeContent.test.paragraphs.join(' ')}
              direction="left"
            />
            <ButtonLink to="gut-test">Explore the Gut Test</ButtonLink>
          </div>
          <Reveal direction="right" delay={0.08}>
            <div className="check-panel">
              <h3>What the test offers</h3>
              <ul className="check-list">
                {homeContent.test.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
              </ul>
              <p className="small-note">{homeContent.test.disclaimer}</p>
            </div>
          </Reveal>
        </div>
      </HomeSection>

      <HomeSection className="section section--dark">
        <div className="container">
          <SectionIntro
            eyebrow="HOW IT WORKS"
            title="Four Simple Steps. A Better Understanding."
            light
            direction="left"
          />
          <div className="steps">
            {homeContent.steps.map((step, index) => (
              <Reveal className="step" key={step.title} direction="open" delay={index * 0.08}>
                <SequenceNumber className="step__number">0{index + 1}</SequenceNumber>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="section__footer" delay={0.12}>
            <p>Your report is an informational wellness assessment. Please discuss any health concerns with your veterinarian.</p>
            <ButtonLink to="how-it-works">See the steps in detail</ButtonLink>
          </Reveal>
        </div>
      </HomeSection>

      <HomeSection className="section section--surface">
        <div className="container">
          <SectionIntro
            eyebrow={homeContent.productsIntro.eyebrow}
            title={homeContent.productsIntro.title}
            body={homeContent.productsIntro.body}
            direction="right"
          />
          <div className="feature-grid feature-grid--four">
            {products.map((product, index) => (
              <Reveal key={product.slug} direction={index % 2 === 0 ? 'left' : 'right'} delay={index * 0.06}>
                <EditorialCard>
                  <SequenceNumber className="editorial-card__number">0{index + 1} / IN DEVELOPMENT</SequenceNumber>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <PageLink className="editorial-card__link" to={product.slug}>
                    View details <ArrowRight size={15} aria-hidden="true" />
                  </PageLink>
                </EditorialCard>
              </Reveal>
            ))}
          </div>
          <Reveal className="section__footer" delay={0.12}>
            <p>Products are in development and are not yet available for purchase.</p>
            <ButtonLink to="products" variant="text">See the full range</ButtonLink>
          </Reveal>
        </div>
      </HomeSection>

      <HomeSection className="section section--gold">
        <div className="container two-column">
          <div>
            <SectionIntro
              eyebrow="OUR SCIENCE"
              title="Behind Every Wag Is a World of Biology."
              body="We explain what a microbiome test can show, what its limitations are and how the findings may contribute to a broader understanding of canine wellness."
              direction="left"
            />
            <ButtonLink to="science">Discover Our Science</ButtonLink>
          </div>
          <Reveal className="science-stamp" direction="open">
            <Dna size={30} aria-hidden="true" />
            <span>Canine-specific</span>
            <strong>Science-led<br />gut wellness</strong>
            <span className="science-stamp__rule" />
            <span>Scientifically guided by GeneAura</span>
          </Reveal>
        </div>
      </HomeSection>

      <HomeSection className="section section--paper">
        <div className="container">
          <SectionIntro
            eyebrow={homeContent.why.eyebrow}
            title={homeContent.why.title}
            direction="right"
          />
          <div className="feature-grid feature-grid--four">
            {homeContent.why.items.map((item, index) => (
              <Reveal className="feature-card" key={item.title} direction={index % 2 === 0 ? 'left' : 'right'} delay={index * 0.06}>
                <SequenceNumber className="feature-card__index">0{index + 1}</SequenceNumber>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </HomeSection>

      <Reveal direction="open">
        <CallToAction
          eyebrow={homeContent.closing.eyebrow}
          title={homeContent.closing.title}
          body={homeContent.closing.paragraphs.join(' ')}
          primary={{ label: 'Begin with LovePuppy', page: 'gut-test' }}
          secondary={{ label: 'Discover LovePuppy', page: 'about' }}
        />
      </Reveal>
    </>
  );
}

const heroLine: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
}
