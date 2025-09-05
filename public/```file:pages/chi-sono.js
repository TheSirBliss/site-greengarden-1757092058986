```javascript
import Link from 'next/link';
import Head from 'next/head';
import styles from '../styles/ChiSono.module.css';

export default function ChiSono() {
  return (
    <>
      <Head>
        <title>GreenGarden - Chi Siamo</title>
        <meta name="description" content="Scopri la nostra filosofia" />
      </Head>
      <nav className={styles.navbar}>
        {/* Navbar (riutilizzare la stessa da index.js o creare un componente separato) */}
        <Link href="/">Home</Link>
        <Link href="/services">Servizi</Link>
        <Link href="/testimonials">Testimonianze</Link>
        <Link href="/contact">Contatti</Link>
      </nav>
      <main className={styles.main}>
        <h1 className={styles.title}>Chi Siamo</h1>
        <p className={styles.description}>
          In GreenGarden crediamo nella bellezza e nella potenza della natura.  Ci dedichiamo a creare giardini unici, riflettendo lo stile e le esigenze di ogni cliente.  Utilizziamo tecniche sostenibili e materiali di alta qualità per garantire risultati duraturi nel tempo. La nostra filosofia si basa sulla passione per il giardinaggio, sulla cura del dettaglio e sulla soddisfazione del cliente.  Vogliamo trasformare i vostri spazi verdi in oasi di pace e benessere.
        </p>
      </main>
    </>
  )
}