"use client";

import { useEffect, useState } from "react";
import { experienceYears } from "@/content";

/**
 * Years of experience, recomputed in the visitor's browser.
 * The static HTML carries the value from build time, then the client swaps in today's number,
 * so "9+" becomes "10+" on its own without anyone touching the site.
 */
export function useYears() {
  const [years, setYears] = useState(() => experienceYears());
  useEffect(() => setYears(experienceYears()), []);
  return years;
}

export function useThisYear() {
  const [y, setY] = useState(() => new Date().getFullYear());
  useEffect(() => setY(new Date().getFullYear()), []);
  return y;
}
