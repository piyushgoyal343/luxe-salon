import React from 'react';
import styles from './Blog.module.css';

export default function Blog({ data, titleData }) {
  if (!data || data.length === 0) return null;

  return (
    <section id="blog" className={`section-padding ${styles.blog}`}>
      <div className="container">
        {/* Section Heading */}
        <div className="text-center">
          <span className="section-subtitle">{titleData?.subtitle?.val1 || 'LATEST BLOG POSTS'}</span>
          <h2 className="section-title">{titleData?.title?.val1 || 'Beauty Secrets & News'}</h2>
        </div>

        {/* Blog Post Grid */}
        <div className={styles.grid}>
          {data.map((post) => (
            <article key={post.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img src={post.val3} alt={post.val1} className={post.image} />
                <span className={styles.category}>{post.val2}</span>
              </div>
              <div className={styles.content}>
                <h3 className={styles.postTitle}>{post.val1}</h3>
                <p className={styles.summary}>{post.val4}</p>
                <a href="#blog" className={styles.readMore}>
                  READ ARTICLE →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
