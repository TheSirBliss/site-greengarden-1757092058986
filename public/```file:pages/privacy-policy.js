```javascript
import Head from 'next/head';
import Footer from '../components/Footer';

export default function PrivacyPolicy() {
  return (
    <>
      <Head>
        <title>GreenGarden - Privacy Policy</title>
        <meta name="description" content="Informativa sulla privacy di GreenGarden" />
      </Head>
      <main>
        <h1>Privacy Policy</h1>
        <p>Testo placeholder per la Privacy Policy.  Sostituire con testo legale conforme.</p>
      </main>
      <Footer />
    </>
  );
}