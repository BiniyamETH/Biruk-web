'use client';

import { useEffect, useState } from 'react';

const buildYear = new Date().getFullYear();

/** Starts from the build-time year so it stays correct even if the site isn't rebuilt. */
export function CurrentYear({ initial = buildYear }: { initial?: number }) {
  const [year, setYear] = useState(initial);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span>{year}</span>;
}
