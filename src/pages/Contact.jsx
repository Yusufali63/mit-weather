import { useState } from "react";
function Contact() {
  const [submitted, setSubmitted] = useState(false);
  // Handle contact form submission
  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  }
  return (
    <div className="content-page">
      <h1>Contact Us</h1>
      <p>
        If you have any questions or suggestions, feel free to contact us.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>

        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Enter your name"
          required
        />

        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email"
          required
        />

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          placeholder="Write your message"
          required
        />

        <button type="submit">Send Message</button>

        {submitted && (
          <p className="success">
            We will contact you soon!
            
          </p>
        )}

      </form>

      <p className="note">
        Thank you for contacting us.
      </p>

    </div>
  );
}

export default Contact;