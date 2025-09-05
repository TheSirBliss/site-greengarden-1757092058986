```javascript
import Link from 'next/link';
import Head from 'next/head';
import styles from '../styles/Contatti.module.css';

export default function Contatti() {
  return (
    <>
      <Head>
        <title>GreenGarden - Contatti</title>
        <meta name="description" content="Contattaci per un preventivo gratuito" />
      </Head>
      <nav className={styles.navbar}>
        {/* Navbar (riutilizzare la stessa da index.js o creare un componente separato) */}
        <Link href="/">Home</Link>
        <Link href="/services">Servizi</Link>
        <Link href="/testimonials">Testimonianze</Link>
        <Link href="/chi-sono">Chi Siamo</Link>
      </nav>
      <main className={styles.main}>
        <h1 className={styles.title}>Contatti</h1>
        <div className={styles.contactInfo}>
          <p><strong>Indirizzo:</strong> Via Roma 10, Milano</p>
          <p><strong>Telefono:</strong> +39 345 678 9012</p>
          <p><strong>Email:</strong> info@greengarden.it</p>
        </div>
        {/* Aggiungere un form di contatto qui se necessario */}
      </main>
    </>
  )
}