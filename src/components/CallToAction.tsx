import { ButtonLink } from './Primitives';

type CallToActionProps = {
  eyebrow?: string;
  title: string;
  body?: string;
  primary?: { label: string; page: string };
  secondary?: { label: string; page: string };
};

export function CallToAction({
  eyebrow = 'A LITTLE MORE SCIENCE. A LOT MORE LOVE.',
  title,
  body,
  primary = { label: 'Explore Gut Testing', page: 'gut-test' },
  secondary = { label: 'Discover LovePuppy', page: 'about' },
}: CallToActionProps) {
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        <div className="cta-band__copy">
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          {body && <p>{body}</p>}
        </div>
        <div className="cta-band__actions">
          <ButtonLink to={primary.page}>{primary.label}</ButtonLink>
          <ButtonLink to={secondary.page} variant="text">{secondary.label}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
