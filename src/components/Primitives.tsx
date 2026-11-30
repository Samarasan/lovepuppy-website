import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from './Reveal';
import { SequenceNumber } from './SequenceNumber';
import type { RevealDirection } from '../lib/motion';

type SectionIntroProps = {
  eyebrow: string;
  title: string;
  body?: string;
  light?: boolean;
  direction?: RevealDirection;
};

export function SectionIntro({ eyebrow, title, body, light = false, direction = 'up' }: SectionIntroProps) {
  return (
    <Reveal className={`section-intro${light ? ' section-intro--light' : ''}`} direction={direction}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {body && <p className="section-lead">{body}</p>}
    </Reveal>
  );
}

type PageIntroProps = SectionIntroProps & {
  number?: string;
  compact?: boolean;
};

export function PageIntro({ eyebrow, title, body, number, compact = false }: PageIntroProps) {
  return (
    <section className={`page-intro${compact ? ' page-intro--compact' : ''}`}>
      <div className="container">
        <Reveal className="page-intro__content">
          <div className="page-intro__meta">
            <p className="eyebrow">{eyebrow}</p>
            {number && <SequenceNumber className="page-intro__number">{number}</SequenceNumber>}
          </div>
          <h1>{title}</h1>
          {body && <p className="page-intro__lead">{body}</p>}
        </Reveal>
      </div>
    </section>
  );
}

type ButtonLinkProps = {
  children: ReactNode;
  to: string;
  variant?: 'solid' | 'outline' | 'text';
  external?: boolean;
  className?: string;
};

type PageLinkProps = {
  children: ReactNode;
  to: string;
  className?: string;
  onClick?: () => void;
};

export function PageLink({ children, to, className, onClick }: PageLinkProps) {
  const hash = to.startsWith('#') ? to : `#${to}`;
  return (
    <Link
      className={className}
      to={{ pathname: '/', hash }}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}

export function ButtonLink({
  children,
  to,
  variant = 'solid',
  external = false,
  className = '',
}: ButtonLinkProps) {
  const classes = `button button--${variant}${className ? ` ${className}` : ''}`;
  const content = (
    <>
      <span>{children}</span>
      {external ? <ArrowUpRight size={17} aria-hidden="true" /> : <ArrowRight size={17} aria-hidden="true" />}
    </>
  );

  if (external) {
    return (
      <a className={classes} href={to} target="_blank" rel="noreferrer">
        {content}
      </a>
    );
  }

  return (
    <PageLink className={classes} to={to}>
      {content}
    </PageLink>
  );
}

type BorderedListProps = {
  items: string[];
  className?: string;
};

export function BorderedList({ items, className = '' }: BorderedListProps) {
  return (
    <ul className={`bordered-list${className ? ` ${className}` : ''}`}>
      {items.map((item, index) => (
        <li key={`${item}-${index}`}>
          <SequenceNumber className="bordered-list__mark" decorative>
            {String(index + 1).padStart(2, '0')}
          </SequenceNumber>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function EditorialCard({ children, className = '' }: CardProps) {
  return <article className={`editorial-card${className ? ` ${className}` : ''}`}>{children}</article>;
}

export function ReferenceList() {
  return (
    <section className="reference-list" aria-labelledby="references-heading">
      <h3 id="references-heading">References</h3>
      <ol>
        <li>
          Pilla R, Suchodolski JS. The role of the canine gut microbiome and metabolome in health and gastrointestinal disease. <em>Frontiers in Veterinary Science</em>, 2020.
        </li>
        <li>
          Coelho LP, et al. Similarity of the dog and human gut microbiomes in gene content and response to diet. <em>Microbiome</em>, 2018.
        </li>
        <li>
          Pilla R, et al. Effects of metronidazole on the fecal microbiome and metabolome in healthy dogs. <em>Journal of Veterinary Internal Medicine</em>, 2020.
        </li>
        <li>
          Guard BC, et al. Characterization of the fecal microbiome during neonatal and early pediatric development in puppies. <em>PLoS One</em>, 2017.
        </li>
        <li>
          AlShawaqfeh MK, et al. A dysbiosis index to assess microbial changes in fecal samples of dogs with chronic inflammatory enteropathy. <em>FEMS Microbiology Ecology</em>, 2017.
        </li>
        <li>
          Song SJ, et al. Cohabiting family members share microbiota with one another and with their dogs. <em>eLife</em>, 2013.
        </li>
      </ol>
      <p className="reference-links">
        {[
          'https://www.frontiersin.org/journals/veterinary-science/articles/10.3389/fvets.2019.00498',
          'https://doi.org/10.1186/s40168-018-0450-3',
          'https://pubmed.ncbi.nlm.nih.gov/32856349/',
          'https://pmc.ncbi.nlm.nih.gov/articles/PMC5407640',
          'https://pubmed.ncbi.nlm.nih.gov/29040443/',
          'https://elifesciences.org/articles/00458',
        ].map((href, index) => (
          <a href={href} target="_blank" rel="noreferrer" key={href}>
            Read paper {index + 1}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        ))}
      </p>
    </section>
  );
}

type CalloutProps = {
  children: ReactNode;
  tone?: 'green' | 'cream';
};

export function Callout({ children, tone = 'green' }: CalloutProps) {
  return <aside className={`callout callout--${tone}`}>{children}</aside>;
}
