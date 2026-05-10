'use client';

import styles from './Collection.module.css';

export function Collection() {
  return (
    <section id="collection-section" className={styles.collection}>
      <div className={styles.collectionContent}>
        <h2 className={styles.collectionTitle}>COLLECTION</h2>
      </div>
    </section>
  );
}
