import { useForm } from 'react-hook-form';
import './App.css';

const EMAIL_PATTERN = /[^@\s]+@[^@\s]+\.[^@\s]+/;

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful }
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      message: ''
    }
  });

  const onSubmit = (data) => {
    console.log('Contact form submission', data);
    reset();
  };

  return (
    <section className="contact-form">
      <h1>Contact Us</h1>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          placeholder="Enter your name"
          {...register('name', { required: 'Name is required.' })}
        />
        {errors.name && <p className="error" role="alert">{errors.name.message}</p>}

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          placeholder="you@example.com"
          {...register('email', {
            required: 'Email is required.',
            pattern: {
              value: EMAIL_PATTERN,
              message: 'Please enter a valid email address.'
            }
          })}
        />
        {errors.email && <p className="error" role="alert">{errors.email.message}</p>}

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          rows="4"
          placeholder="How can we help?"
          {...register('message', { required: 'Message is required.' })}
        />
        {errors.message && <p className="error" role="alert">{errors.message.message}</p>}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>

        {isSubmitSuccessful && (
          <p className="success" role="status">
            Thanks for reaching out! We'll get back to you soon.
          </p>
        )}
      </form>
    </section>
  );
}
