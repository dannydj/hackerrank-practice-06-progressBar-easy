import styles from './ProgressBar.module.css'

export interface ProgressBarProps {
  /** Current progress value between 0 and 100 (inclusive). */
  value: number
  /** Accessible label describing what this progress bar tracks. */
  label: string
}

/**
 * A visual progress bar that shows completion from 0% to 100%.
 *
 * TODO 1: Clamp `value` so values below 0 are treated as 0
 *         and values above 100 are treated as 100.
 *
 * TODO 2: Apply the correct ARIA attributes to the outer container
 *         so assistive technologies can read the progress:
 *         - role="progressbar"
 *         - aria-valuenow  (the clamped numeric value)
 *         - aria-valuemin  (always 0)
 *         - aria-valuemax  (always 100)
 *         - aria-label     (use the `label` prop)
 *
 * TODO 3: Set the width of the inner fill element to reflect
 *         the clamped percentage (e.g. width: "42%").
 *
 * TODO 4: Render the percentage text inside the bar
 *         as "<value>%" (using the clamped value).
 *         When value is 0 the label should still be visible
 *         outside/beside the bar — see the CSS class `labelOutside`.
 */
export default function ProgressBar({ value, label }: ProgressBarProps) {
  // TODO 1: clamp value
  const clamped = value > 100 ? 100 : value < 0 ? 0 : value // ← replace this line

  return (
    <div role='progressbar' aria-label={label} className={styles.wrapper} aria-valuenow={clamped} aria-valuemin={0} aria-valuemax={100}>
      <span className={styles.srOnly}>{label}</span>

      {/* TODO 2: add ARIA attributes here */}
      <div className={styles.track}>
        {/* TODO 3 & 4: set width and render percentage label */}
        <div className={styles.fill} style={{ width: `${clamped}%` }} data-testid='progress-fill'>
          {clamped}%
        </div>
      </div>
    </div>
  )
}
