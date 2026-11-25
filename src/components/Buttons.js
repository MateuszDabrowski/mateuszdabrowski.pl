/* eslint-disable import/no-unresolved */
import clsx from 'clsx';

import styles from '@site/src/pages/styles.module.css';

/**
 * Both components lead to a page to read, on this site or another, so they
 * take the amber read-button fill (styles.readButton), the same as "See my
 * work" on the homepage. Blue fills are for buttons that act. wrapButton lets
 * a long label take a second line where the column is narrow. It used to run
 * past the button's edge ("Trailblazer Community Groups events" on a phone).
 */

/**
 * A reusable button component that generates an HTML anchor tag with a specified link, text, and optional new tab behavior.
 *
 * @param {string} link - The URL for the button link
 * @param {string} text - The text to be displayed on the button
 * @param {boolean} [newTab=false] - Whether the button should open in a new tab
 * @return {JSX.Element} The button component
 */
const Button = ({ link, text, newTab = false }) => (
    <>
        <a className={clsx('button button--lg col col--6 col--offset-3', styles.readButton, styles.wrapButton)} href={link} target={newTab ? '_blank' : '_self'}>{text}</a>
    </>
);

/**
 * A reusable button row component that generates two HTML anchor tags with specified links, text, and optional new tab behavior.
 *
 * @param {string} linkLeft - The URL for the left button link
 * @param {string} textLeft - The text to be displayed on the left button
 * @param {boolean} [newTabLeft=false] - Whether the left button should open in a new tab
 * @param {string} linkRight - The URL for the right button link
 * @param {string} textRight - The text to be displayed on the right button
 * @param {boolean} [newTabRight=false] - Whether the right button should open in a new tab
 * @return {JSX.Element} The button row component
 */
const ButtonRow = ({ linkLeft, textLeft, newTabLeft = false, linkRight, textRight, newTabRight = false}) => (
    <>
        <div className="col col--12">
            <a className={clsx('button button--lg col col--5 col--offset-0', styles.readButton, styles.wrapButton)} href={linkLeft} target={newTabLeft ? '_blank' : '_self'}>{textLeft}</a>
            <a className={clsx('button button--lg col col--5 col--offset-2', styles.readButton, styles.wrapButton)} href={linkRight} target={newTabRight ? '_blank' : '_self'}>{textRight}</a>
        </div>
    </>
);

export { Button, ButtonRow }