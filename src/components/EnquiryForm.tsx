import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, PawPrint } from 'lucide-react';

type EnquiryFormProps = {
  kind: 'test' | 'contact';
};

type SubmissionStatus = {
  tone: 'success' | 'error';
  message: string;
};

const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim();

export function EnquiryForm({ kind }: EnquiryFormProps) {
  const [status, setStatus] = useState<SubmissionStatus | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const isTest = kind === 'test';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);
    const form = event.currentTarget;

    if (!endpoint) {
      setStatus({
        tone: 'error',
        message: 'This form is not connected to an enquiry service yet. Please try again later.',
      });
      return;
    }

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    setSubmitting(true);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind, ...payload }),
      });

      if (!response.ok) {
        throw new Error(`Enquiry service returned ${response.status}.`);
      }

      form.reset();
      setStatus({
        tone: 'success',
        message: 'Thank you. Your enquiry has been sent to the LovePuppy team.',
      });
    } catch (error) {
      const detail = error instanceof Error ? error.message : 'The request could not be completed.';
      setStatus({
        tone: 'error',
        message: `We could not send your enquiry. ${detail} Please try again later.`,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} aria-busy={submitting}>
      <div className="enquiry-form__intro">
        <span className="enquiry-form__signature"><PawPrint size={18} aria-hidden="true" /> Thoughtfully created for dogs</span>
        <p>All fields are required.</p>
      </div>
      <div className="form-grid">
        {isTest && (
          <>
            <FormField id="dog-name" label="Dog's name" name="dog" required />
            <FormField id="dog-age" label="Dog's age" name="age" placeholder="e.g. 3 years" required />
            <FormField id="dog-breed" label="Breed" name="breed" placeholder="Breed or mixed breed" required />
            <FormField id="parent-name" label="Dog parent's name" name="name" required />
            <FormField id="city" label="City" name="city" required />
          </>
        )}
        {!isTest && <FormField id="contact-name" label="Your name" name="name" required />}
        <FormField
          id={`${kind}-email`}
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
        {isTest ? (
          <FormField
            id="phone"
            label="Phone number"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
          />
        ) : (
          <label className="form-field form-field--wide" htmlFor="contact-topic">
            <span>Topic</span>
            <select id="contact-topic" name="topic" defaultValue="General question" required>
              <option>General question</option>
              <option>Gut Microbiome Test</option>
              <option>Products</option>
              <option>Veterinary partnership</option>
            </select>
          </label>
        )}
        <label className="form-field form-field--wide" htmlFor={`${kind}-message`}>
          <span>{isTest ? 'Enquiry message' : 'Message'}</span>
          <textarea
            id={`${kind}-message`}
            name="message"
            rows={4}
            maxLength={3000}
            required
          />
        </label>
      </div>
      <div className="form-actions">
        <button className="button button--solid" type="submit" disabled={submitting}>
          <span>{submitting ? 'Sending...' : isTest ? 'Send Enquiry' : 'Send Message'}</span>
          {status?.tone === 'success' ? <Check size={17} aria-hidden="true" /> : <ArrowRight size={17} aria-hidden="true" />}
        </button>
        <p>We ask only for what we need to respond to your enquiry.</p>
      </div>
      {status && (
        <p className={`form-status form-status--${status.tone}`} role={status.tone === 'error' ? 'alert' : 'status'}>
          {status.message}
        </p>
      )}
    </form>
  );
}

type FormFieldProps = {
  id: string;
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
};

function FormField({
  id,
  label,
  name,
  type = 'text',
  placeholder,
  autoComplete,
  required = false,
}: FormFieldProps) {
  return (
    <label className="form-field" htmlFor={id}>
      <span>{label}</span>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        maxLength={200}
        required={required}
      />
    </label>
  );
}
