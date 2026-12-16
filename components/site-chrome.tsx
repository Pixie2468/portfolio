"use client";

import type { ReactNode } from "react";
import { Footer } from "./footer";
import { MotionProvider } from "./motion-provider";
import { Navbar } from "./navbar";
import { ReadingRule } from "./reading-rule";

export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <MotionProvider>
      <ReadingRule />
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </MotionProvider>
  );
}
