"use client";

import { NextStudio } from 'next-sanity/studio';
import config from '../../../sanity.config'; // Adjust dots to reach root

export default function StudioPage() {
  return <NextStudio config={config} />;
}