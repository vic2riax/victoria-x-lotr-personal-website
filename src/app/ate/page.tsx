import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getGalleryImages } from "@/lib/gallery";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Ate · Victoria Xie",
  description: "Things Victoria has eaten.",
};

export default function AtePage() {
  const images = getGalleryImages("ate");

  return (
    <main className={styles.page}>
      <Link href="/" className={styles.back}>
        ← Back to the map
      </Link>

      <h1 className={styles.heading}>
        <img src="/images/map/ate.png" alt="Ate" className={styles.headingImage} />
      </h1>

      <ul className={styles.gallery}>
        {images.map((src, index) => (
          <li key={src} className={styles.tile}>
            <Image
              src={src}
              alt={`Something I ate (${index + 1} of ${images.length})`}
              fill
              sizes="(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 25vw"
              className={styles.photo}
            />
          </li>
        ))}
      </ul>
    </main>
  );
}
