
import { useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.target.reset();
  }

  return (
    <div className="contact-page">
      <h1>Contact Us</h1>

      <p>
        Have a question or feedback? Send us a message.
      </p>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your name"
            required
          />
        </div>

        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            required
          />
        </div>

        <div>
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            placeholder="Write your message"
            rows="5"
            required
          />
        </div>

        <button type="submit">Send Message</button>
      </form>

      {submitted && (
        <p className="success-message">
          Thank you! Your message has been submitted successfully.
        </p>
      )}
    </div>
  );
}

export default Contact;
