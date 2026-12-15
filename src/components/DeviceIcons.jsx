/**
 * DeviceIcons.jsx
 *
 * The devices an App Store app runs on, as a row of outline icons. Drawn on 5 December 2026 for
 * the first screen of the app pages (AppPage.jsx passes its own placing there), and used on the
 * app cards of the homepage and the Apps page (AppShowcase.js) since the same day, in place of
 * the chips that named the systems.
 *
 * The icons are hidden from screen readers. The children say the same thing as a sentence,
 * which is in the page for screen readers, search engines and the Markdown copy (plugins/llms-txt
 * keeps a component's children), and hidden from the eye. Each icon names its device on hover.
 */
import React from 'react';
import clsx from 'clsx';
import styles from './DeviceIcons.module.css';

export { styles as deviceRow };

// Outline drawings of the devices, on a 24 x 24 grid. Plain shapes drawn for this site.
// Redrawn on 5 December 2026 at the author's word, as the first set had the iPhone and the iPad
// as two upright rectangles and the Mac's screen narrower than its base. Now each has a shape
// of its own: the iPhone upright and narrow, the iPad lying wide, and the Mac a laptop whose
// keyboard starts as wide as its screen and widens towards the viewer. The Duo is the first
// drawing, a screen with its fold: the author found it fine, and an angled version "looks like
// book". Leave it.
//
// Each drawing has a box of its own: x is where it starts on the grid and w how wide it is,
// both with the 1.5 stroke counted in. The icon is as wide as its drawing, so a constant gap
// in the stylesheet is a constant distance between the drawings. In one shared 24-unit box
// each, the narrow iPhone and watch stood further from their neighbours than the wide iPad
// and Mac did from each other.
const DEVICES = {
    // 10 x 19: inside the stroke that leaves 8.5 x 17.5, close to the screen's own 9:19.5.
    // At 9 x 20 the author found it too narrow for an iPhone.
    'iPhone': { x: 6.25, w: 11.5, shape: <><rect x="7" y="2.5" width="10" height="19" rx="2.75" /><path d="M10.75 5.5h2.5" /></> },
    'iPhone Duo': { x: 2.25, w: 19.5, shape: <><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M12 4v16" /></> },
    'iPad': { x: 1.25, w: 21.5, shape: <><rect x="2" y="4.5" width="20" height="15" rx="2.5" /><path d="M10 16.5h4" /></> },
    'Mac': { x: 1.25, w: 21.5, shape: <path d="M4 15.5V6a1.5 1.5 0 0 1 1.5-1.5h13A1.5 1.5 0 0 1 20 6v9.5M2 20h20l-2-4.5H4L2 20Z" /> },
    'Apple Watch': { x: 6.25, w: 11.5, shape: <><rect x="7" y="6.5" width="10" height="11" rx="3" /><path d="M9.2 6.5 9.8 3h4.4l.6 3.5M9.2 17.5 9.8 21h4.4l.6-3.5" /></> },
    // Where the two web tools run (15 December 2026): a browser window for Diagramforce, and a
    // cloud for SQL Studio, which runs inside Marketing Cloud Engagement. Both are as wide as the Mac.
    'Web': { x: 1.25, w: 21.5, shape: <><rect x="2" y="4.5" width="20" height="15" rx="2.5" /><path d="M2 9h20M5.25 6.75h.01M7.75 6.75h.01" /></> },
    'Marketing Cloud Engagement': { x: 1.25, w: 21.5, shape: <path d="M6.75 19a4.75 4.75 0 0 1-.6-9.46 6.25 6.25 0 0 1 12.02 1.2A4.2 4.2 0 0 1 17.8 19H6.75Z" /> },
    // Not a device: the tag of the version line under the devices (LiveVersion in AppPage.jsx). As
    // tall as the Mac's drawing (at 18 the author found it too big) and in a box as tight as the
    // devices', so its text stands as far from it as "OS 26 or later" does from the last device.
    // Under a lone Mac the text therefore starts 4.5 px left of the Mac's.
    'Version': { x: 1.25, w: 17, shape: <><path d="M2 11.4V5.63A1.29 1.29 0 0 1 3.29 4.34h5.77a1.72 1.72 0 0 1 1.21.52l6.72 6.72a1.72 1.72 0 0 1 0 2.41l-5.34 5.34a1.72 1.72 0 0 1-2.41 0L2.52 12.61A1.72 1.72 0 0 1 2 11.4Z" /><circle cx="6.1" cy="8.43" r="1.1" /></> },
};

/**
 * One drawing, as tall as size and as wide as it was drawn.
 *
 * @param {string} name - A key of DEVICES.
 * @param {number} [size] - Its height in rem.
 * @param {boolean} [titled] - Names the device on hover.
 * @return {JSX.Element} The icon, hidden from screen readers.
 */
export function DeviceIcon({ name, size = 1.5, titled = false }) {
    const drawing = DEVICES[name];
    if (!drawing) throw new Error(`DeviceIcons: no drawing for "${name}" in src/components/DeviceIcons.jsx`);
    return (
        <span className={styles.deviceIcon} title={titled ? name : undefined} aria-hidden="true">
            <svg viewBox={`${drawing.x} 0 ${drawing.w} 24`} style={{ width: `${(drawing.w / 24) * size}rem`, height: `${size}rem` }}>{drawing.shape}</svg>
        </span>
    );
}

/**
 * The row of icons. It sets no margin, colour or alignment of its own: the place that shows it
 * passes those through className.
 *
 * @param {string[]} devices - Keys of DEVICES, in the order shown.
 * @param {string} [note] - A short text after the icons, such as the oldest system the app takes.
 * @param {number} [size] - The icons' height in rem. The 24 grid units of a drawing's height map to it.
 * @param {string} [className] - The placing: margin, colour, alignment.
 * @param {object} [style] - Inline style, for a one-off place.
 * @param {React.ReactNode} children - The devices and systems as one sentence.
 * @return {JSX.Element} The row.
 */
export default function DeviceIcons({ devices, note, size = 1.5, className, style, children }) {
    return (
        <p className={clsx(styles.devices, className)} style={style}>
            {devices.map((device) => <DeviceIcon key={device} name={device} size={size} titled />)}
            {note && <span className={styles.deviceNote} aria-hidden="true">{note}</span>}
            <span className={styles.srOnly}>{children}</span>
        </p>
    );
}
