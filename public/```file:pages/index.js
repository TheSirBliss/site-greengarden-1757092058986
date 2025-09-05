```javascript
// ... (Codice esistente di index.js)

import { useState, useEffect } from 'react';

const testimonials = [
  {"author": "Mario Rossi", "quote": "Servizio eccellente e professionale!"},
  {"author": "Anna Bianchi", "quote": "Il mio giardino non è mai stato così bello."}
];

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentTestimonial((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000); // Cambia testimonianza ogni 5 secondi

    return () => clearInterval(intervalId);
  }, []);


  return (
    <>
      {/* ... (Codice esistente) */}
      <div className={styles.testimonialCarousel}>
        <p className={styles.testimonialQuote}>"{testimonials[currentTestimonial].quote}"</p>
        <p className={styles.testimonialAuthor}>— {testimonials[currentTestimonial].author}</p>
      </div>
      {/* ... (Codice esistente) */}
    </>
  );
}