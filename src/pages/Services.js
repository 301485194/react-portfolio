import React from 'react';

export default function Services() {
  const services = [
    'Front-end web development (React)',
    'Responsive UI design',
    'Small full-stack projects',
    'Code reviews & debugging'
  ];
  return (
    <section className="services">
      <h2>Services</h2>
      <ul>
        {services.map((s, i) => <li key={i}>{s}</li>)}
      </ul>
    </section>
  );
}