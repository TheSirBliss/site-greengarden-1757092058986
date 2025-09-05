```javascript
import Link from 'next/link';
import Head from 'next/head';
import styles from '../styles/Blog.module.css';

// Placeholder per i dati del blog (sostituire con dati reali)
const blogPosts = [
  { title: "Post 1", content: "Contenuto del post 1" },
  { title: "Post 2", content: "Contenuto del post 2" },
  { title: "Post 3", content: "Contenuto del post 3" }
];

export default function Blog() {
  return (
    <>
      <Head>
        <title>GreenGarden - Blog</title>
        <meta name="description" content="Il nostro blog di giardinaggio" />
      </Head>
      <nav className={styles.navbar}>
        {/* Navbar (riutilizzare la stessa da index.js o creare un componente separato) */}
        <Link href="/">Home</Link>
        <Link href="/services">Servizi</Link>
        <Link href="/testimonials">Testimonianze</Link>
        <Link href="/contact">Contatti</Link>
      </nav>
      <main className={styles.main}>
        <h1 className={styles.title}>Blog</h1>
        <div className={styles.blogPosts}>
          {blogPosts.map((post, index) => (
            <div key={index} className={styles.blogPost}>
              <h3>{post.title}</h3>
              <p>{post.content}</p>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}