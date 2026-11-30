import { useState } from 'react';
import { Check, X } from 'lucide-react';
import {
  disclaimers,
  gutTestContent,
  howItWorks,
  homeContent,
  reportContent,
} from '../content/lovepuppy';
import { CallToAction } from '../components/CallToAction';
import { EnquiryForm } from '../components/EnquiryForm';
import {
  BorderedList,
  ButtonLink,
  Callout,
  EditorialCard,
  PageIntro,
  PageLink,
  SectionIntro,
} from '../components/Primitives';
import { Reveal } from '../components/Reveal';
import { SequenceNumber } from '../components/SequenceNumber';

export function GutTestPage() {
  return (
    <>
      <PageIntro
        eyebrow="GUT MICROBIOME TEST"
        title={gutTestContent.title}
        body={gutTestContent.intro.join(' ')}
      />

      <section className="section section--surface section--tight">
        <div className="container">
          <div className="two-column">
            <SectionIntro eyebrow="WHAT THE TEST EXPLORES" title="A clear look at the microbial picture." />
            <div className="test-card-grid">
              <Reveal className="test-card">
                <span className="test-card__label">What can you learn?</span>
                <h3>Explore the community.</h3>
                <ul className="plain-list">
                  {gutTestContent.learn.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </Reveal>
              <Reveal className="test-card">
                <span className="test-card__label">What you receive</span>
                <h3>Understand what comes next.</h3>
                <ul className="plain-list">
                  {gutTestContent.receive.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </Reveal>
            </div>
          </div>
          <Callout tone="cream">
            <p>{disclaimers.short}</p>
          </Callout>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="two-column">
            <SectionIntro
              eyebrow="INSIDE THE REPORT"
              title="One Score. Twenty Traits. A Plan for the Bowl."
              body="Your dog's report starts with a Gut Balance Score out of 100, then goes species by species."
            />
            <div>
              <BorderedList items={gutTestContent.reportFeatures} />
              <div className="section__footer">
                <ButtonLink to="report" variant="text">See a Sample Report</ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--green">
        <div className="container">
          <SectionIntro
            eyebrow="DID YOU KNOW?"
            title="Your Dog Is Never Really Alone."
            body="There is a whole crowd travelling with them on every walk. A few things researchers have learned about it:"
            light
          />
          <div className="stat-grid">
            {gutTestContent.facts.map((fact) => (
              <Reveal className="stat" key={fact.figure}>
                <span className="stat__figure">{fact.figure}</span>
                {fact.unit && <span className="stat__label">{fact.unit}</span>}
                <p>{fact.detail}</p>
              </Reveal>
            ))}
          </div>
          <p className="section-note">
            These are findings from published studies, not LovePuppy test results.
            {' '}References are on the <PageLink to="microbes">Meet the Microbes</PageLink> page.
          </p>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container">
          <SectionIntro
            eyebrow="TEST YOUR GUT FEELING"
            title="Three Quick Questions. How Well Do You Know Your Dog's Tummy?"
          />
          <Quiz />
          <div className="section__footer">
            <p>Curious what is going on inside your own dog? That is exactly what the test is for.</p>
            <ButtonLink to="gut-test#enquire">Enquire About the Test</ButtonLink>
          </div>
        </div>
      </section>

      <section className="section section--gold">
        <div className="container two-column">
          <div>
            <SectionIntro eyebrow="IS IT FOR MY DOG?" title="Good Reasons to Get Curious." />
            <BorderedList items={gutTestContent.reasons} />
          </div>
          <div>
            <SectionIntro eyebrow="NO NEEDLES. NO CLINIC VISIT." title="No stress for your dog." />
            <p>Your dog provides a small stool sample at home with the kit. The sample is analysed in an NABL-accredited laboratory, and the data is processed through GeneAura's own bioinformatics pipeline.</p>
            <Callout>
              <p>If your dog is unwell, please see your veterinarian first. The test is a wellness assessment, not a way to diagnose illness.</p>
            </Callout>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container two-column">
          <SectionIntro eyebrow="GOOD QUESTIONS" title="Before You Ask." />
          <div className="accordion-list">
            {gutTestContent.questions.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface" id="enquire">
        <div className="container form-layout">
          <div className="form-layout__aside">
            <p className="eyebrow">TEST ENQUIRY</p>
            <h2>Tell Us About Your Dog.</h2>
            <p>Share a few details and the LovePuppy team will get back to you about the Gut Microbiome Test.</p>
          </div>
          <EnquiryForm kind="test" />
        </div>
      </section>
    </>
  );
}

function Quiz() {
  const [answers, setAnswers] = useState<Record<number, string>>({});

  return (
    <div className="quiz">
      {gutTestContent.quiz.map((item, index) => {
        const answer = answers[index];
        const isCorrect = answer === item.correct;

        return (
          <div className="quiz-item" key={item.question}>
            <p>{item.question}</p>
            <div className="quiz-item__actions" role="group" aria-label={`Answer question ${index + 1}`}>
              {['True', 'False'].map((option) => (
                <button
                  type="button"
                  key={option}
                  aria-pressed={answer === option}
                  onClick={() => setAnswers((previous) => ({ ...previous, [index]: option }))}
                >
                  {option}
                </button>
              ))}
            </div>
            {answer && (
              <p className="quiz-item__answer" aria-live="polite">
                {isCorrect ? <Check size={14} aria-hidden="true" /> : <X size={14} aria-hidden="true" />}
                <span><strong>{isCorrect ? 'That is right.' : `Not quite. The answer is ${item.correct}.`}</strong> {item.explanation}</span>
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function ReportPage() {
  return (
    <>
      <PageIntro eyebrow="YOUR REPORT" title={reportContent.title} body={reportContent.intro} />
      <section className="section section--surface section--tight">
        <div className="container two-column">
          <SectionIntro eyebrow="PAGE ONE" title="The Scorecard: Everything at a Glance." body="The report opens with a single Gut Balance Score and a one-page scorecard of every trait." />
          <SampleScorecard />
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionIntro
            eyebrow="SAMPLE REPORT · AT A GLANCE"
            title="Down to the Species."
            body="The test uses shotgun sequencing, which reads DNA in the sample, so microbes are named at species level wherever the research allows. Each one is compared with the range seen in healthy dogs."
          />
          <div className="stat-grid">
            {reportContent.highlights.map((item) => (
              <Reveal className="stat" key={item.value}>
                <span className="stat__figure">{item.value}</span>
                <p>{item.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container">
          <SectionIntro eyebrow="SECTION BY SECTION" title="What Your Report Covers." />
          <div className="feature-grid feature-grid--three">
            {reportContent.sections.map((item, index) => (
              <Reveal className="feature-card" key={item.title} delay={(index % 3) * 0.04}>
                <span className="feature-card__index">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
          <p className="section-note">The report also includes your dog's age in human years, a glossary and references to published canine studies behind each trait.</p>
        </div>
      </section>

      <section className="section section--gold">
        <div className="container two-column">
          <div>
            <SectionIntro eyebrow="READING THE LABELS" title="What the Words Mean." />
            <div className="accordion-list">
              {reportContent.terms.map((item) => (
                <details key={item.term}>
                  <summary>{item.term}</summary>
                  <p>{item.text}</p>
                </details>
              ))}
            </div>
          </div>
          <div>
            <SectionIntro eyebrow="A WELLNESS ASSESSMENT" title="What the report cannot tell you." />
            <BorderedList items={reportContent.limitations} />
            <Callout>
              <p>Read your report together with your veterinarian, especially if your dog has a known condition or is unwell.</p>
            </Callout>
          </div>
        </div>
      </section>

      <CallToAction
        title="A clearer picture starts with one small sample."
        primary={{ label: 'Enquire About the Test', page: 'gut-test#enquire' }}
        secondary={{ label: 'Meet the Microbes', page: 'microbes' }}
      />
    </>
  );
}

function SampleScorecard() {
  return (
    <div className="scorecard">
      <div className="scorecard__top">
        <div>
          <p className="eyebrow">SAMPLE REPORT · ILLUSTRATIVE VALUES</p>
          <p>{reportContent.score.dog}</p>
        </div>
        <div className="scorecard__score">
          <strong>{reportContent.score.value}</strong>
          <span>/ 100</span>
        </div>
      </div>
      <p className="scorecard__label">{reportContent.score.label}</p>
      <div className="scorecard__range" aria-hidden="true"><span /><span /><span /></div>
      <div className="scorecard__legend">
        {reportContent.score.range.map((range) => <span key={range}>{range}</span>)}
      </div>
      <div className="trait-groups">
        {reportContent.traits.map((group) => (
          <div className="trait-group" key={group.group}>
            <h3>{group.group}</h3>
            <ul>
              {group.items.map((item) => {
                const [name, result] = item.split(' - ');
                return <li key={name}><span>{name}</span><span>{result}</span></li>;
              })}
            </ul>
          </div>
        ))}
      </div>
      <p className="scorecard__note">{reportContent.score.note}</p>
    </div>
  );
}

export function HowItWorksPage() {
  return (
    <>
      <PageIntro
        eyebrow="HOW IT WORKS"
        title="Four Simple Steps. A Better Understanding."
        body={howItWorks.intro}
      />
      <section className="section section--green">
        <div className="container">
          <div className="steps steps--light">
            {homeContent.steps.map((step, index) => (
              <Reveal className="step" key={step.title}>
                <SequenceNumber className="step__number">0{index + 1}</SequenceNumber>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </Reveal>
            ))}
          </div>
          <div className="section__footer">
            <p>{howItWorks.note}</p>
            <ButtonLink to="gut-test">Start Your Dog's Gut Journey</ButtonLink>
          </div>
        </div>
      </section>
      <section className="section section--surface">
        <div className="container two-column">
          <SectionIntro eyebrow="A CLEAR PROCESS" title="From sample to understanding." />
          <div className="numbered-grid">
            {homeContent.steps.map((step, index) => (
              <EditorialCard key={step.title}>
                <SequenceNumber className="editorial-card__number">0{index + 1}</SequenceNumber>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </EditorialCard>
            ))}
          </div>
        </div>
      </section>
      <Callout tone="cream">
        <p>{disclaimers.short}</p>
        <ButtonLink to="report" variant="text">See a Sample Report</ButtonLink>
      </Callout>
    </>
  );
}
