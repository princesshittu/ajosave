"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import styles from "../error.module.css";

export default function CirclesError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className={styles.container} role="alert" aria-live="assertive">
      <div className={styles.inner}>
        <span aria-hidden="true" style={{ fontSize: "2.5rem" }}>⚠️</span>
        <h2 className={styles.title}>Failed to load circles</h2>
        <p className={styles.message}>
          We couldn&apos;t fetch the circles. Check your connection and try again.
        </p>
        <Button onClick={reset} aria-label="Retry loading circles">Try again</Button>
      </div>
    </div>
  );
}
