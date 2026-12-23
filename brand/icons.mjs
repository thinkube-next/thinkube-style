// Copyright Alejandro Martínez Corriá and the Thinkube contributors
// SPDX-License-Identifier: Apache-2.0

import { readFileSync } from 'node:fs';

// Retain existing service icon identifiers while moving to open sketch artwork.
const sources = {
  dashboard: 'application', code: 'develop', docs: 'document', search: 'search',
  g330: 'g330', observability: 'operate', devops: 'devops', data: 'data',
  vector: 'vector', artifact: 'artifact', design: 'design', ai: 'ai',
  application: 'application', infrastructure: 'infrastructure', security: 'security',
};

export const NAMES = Object.keys(sources);

export function toSVG(name, color) {
  if (!Object.hasOwn(sources, name)) throw new Error(`Unknown service icon: ${name}`);
  const source = readFileSync(new URL(`./artwork/sketch/${sources[name]}.svg`, import.meta.url), 'utf8');
  return source.replaceAll('currentColor', color);
}

// Ordinary UI icons no longer carry a hexagon frame.
export function lucideToSVG(name, source, color) {
  return source.replaceAll('currentColor', color);
}

// Existing character outlines no longer carry a frame.
export function charToSVG(key, d, color) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-90 -90 180 180" role="img"><title>${key}</title><path d="${d}" fill="${color}"/></svg>\n`;
}
