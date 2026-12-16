/**
 * Diagram.jsx
 *
 * An article's Diagramforce diagram: the figure of DiagramFigure.jsx, with the
 * "Open in Diagramforce" link looked up by the image's name in
 * src/data/diagramforceLinks.js. A diagram without a link there shows the
 * caption alone.
 *
 * A page that names its own links, as the app pages do, uses DiagramFigure.jsx
 * directly and so leaves the links file out of what it ships.
 *
 * Props: those of DiagramFigure.jsx, where
 *   name      - is also the key of the diagram's link in src/data/diagramforceLinks.js
 *   link      - replaces the one in diagramforceLinks.js. A draft article names its
 *               link here: the link holds the whole diagram, and the shared file is
 *               public while the draft is not.
 */
import React from 'react';
import DiagramFigure, { themed, LAZY } from './DiagramFigure';
import diagramforceLinks from '../data/diagramforceLinks';

export { themed, LAZY };

export default function Diagram({ name, link, ...figure }) {
  return <DiagramFigure name={name} link={link ?? diagramforceLinks[name]} {...figure} />;
}
