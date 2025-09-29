import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Contact() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ first: '', last: '', phone: '', email: '', message: '' });

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Save to localStorage for instructor review (simple capture)
    const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
    submissions.push({ ...form, submittedAt: new Date().toISOString() });
    localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
    // Optionally show a quick confirmation then redirect to Home
    alert('Message captured. Redirecting to Home.');
    navigate('/');
  }

  return (
    <section className="contact">
      <h2>Contact</h2>
      <form onSubmit={handleSubmit} className="contact-form" aria-label="Contact form">
        <div className="row">
          <input name="first" value={form.first} onChange={handleChange} placeholder="First Name" required />
          <input name="last" value={form.last} onChange={handleChange} placeholder="Last Name" required />
        </div>
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Contact Number" />
        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" required />
        <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message" required />
        <button type="submit" className="btn">Send Message</button>
      </form>

      <aside className="contact-info">
        <p>Email: mhoss281@my.centennialcollege.ca</p>
        <p>Phone: +1 (437) 655-3057</p>
      </aside>
    </section>
  );
}