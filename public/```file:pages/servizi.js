```javascript
import Link from 'next/link';
import Head from 'next/head';
import styles from '../styles/Servizi.module.css';

const serviziData = [
  {"name": "Manutenzione giardini", "description": "Cura periodica del verde e potature."},
  {"name": "Progettazione", "description": "Creazione di spazi verdi personalizzati."}
];

export default function Servizi() {
  return (
    <>
      <Head>
        <title>GreenGarden - Servizi</title>
        <meta name="description" content="I nostri servizi di giardinaggio" />
      </Head>
      <nav className={styles.navbar}>
        {/* Navbar (riutilizzare la stessa da index.js o creare un componente separato) */}
        <Link href="/">Home</Link>
        <Link href="/chi-sono">Chi Siamo</Link>
        <Link href="/testimonials">Testimonianze</Link>
        <Link href="/contact">Contatti</Link>
      </nav>
      <main className={styles.main}>
        <h1 className={styles.title}>Servizi</h1>
        <div className={styles.servicesGrid}>
          {serviziData.map((servizio, index) => (
            <div key={index} className={styles.serviceCard}>
              <h2>{servizio.name}</h2>
              <p>{servizio.description}</p>
              <button className={styles.button}>Prenota</button>
            </div>
          ))}
        </div>
      </main>
    </>
  )
}