"use client";

import { useEffect, useState, type AnimationEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { mapLabels } from "@/data/mapLabels";
import styles from "./WorldMap.module.css";

export default function WorldMap() {
  const [hasMounted, setHasMounted] = useState(false);
  const [titleWritten, setTitleWritten] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapShown, setMapShown] = useState(false);

    useEffect(() => {
        setHasMounted(true);
    }, []);

  const startReveal = titleWritten && mapLoaded;

  let mapLayerClass = styles.mapLayer;
  if (mapShown) {
    mapLayerClass += " " + styles.ready;
  } else if (startReveal) {
    mapLayerClass += " " + styles.materialize;
  }

  function handleRevealEnd(event: AnimationEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) {
      setMapShown(true);
    }
  }

    return (
    <div className={styles.stage}>
      <div className={styles.map}>
        <img
          src="/images/map/destination.png"
          alt="Choose your destination..."
          className={hasMounted ? `${styles.title} ${styles.writing}` : styles.title}
          onAnimationEnd={() => setTitleWritten(true)}
        />

        <div className={mapLayerClass} onAnimationEnd={handleRevealEnd}>
          <Image
            src="/images/map/lotrmap.png"
            alt="Map of Victoria's world"
            fill
            sizes="100vw"
            preload
            onLoad={() => setMapLoaded(true)}
          />

          <img src="/images/map/dotted-trail.png" alt="" className={styles.trail} />

          {mapLabels.map((label) => (
            <Link
              key={label.id}
              href={label.href}
              className={styles.label}
              style={{
                top: `${label.top}%`,
                left: `${label.left}%`,
                width: `${label.width}%`,
              }}
            >
              <img src={label.src} alt={label.alt} className={styles.labelImage} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
    



