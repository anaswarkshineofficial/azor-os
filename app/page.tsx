"use client";

import { useState } from "react";
import Boot from "@/components/boot/Boot";
import Terminal from "@/components/terminal/Terminal";

export default function Home() {
  const [bootFinished, setBootFinished] = useState(false);

  if (!bootFinished) {
    return (
      <Boot onComplete={() => setBootFinished(true)} />
    );
  }

  return <Terminal />;
}