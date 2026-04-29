import { useState } from 'react'
import ProgressBar from './components/ProgressBar'
import styles from './App.module.css'

const STEP = 10

export default function App() {
  const [progress, setProgress] = useState(0)

  const increment = () => setProgress((p) => p + STEP)
  const decrement = () => setProgress((p) => p - STEP)
  const reset = () => setProgress(0)

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Progress Bar Exercise</h1>

      <section className={styles.card} aria-label="Progress demo">
        <ProgressBar value={progress} label="Task completion" />

        <div className={styles.controls}>
          <button onClick={decrement} aria-label="Decrease progress by 10">
            −10
          </button>
          <button onClick={reset} aria-label="Reset progress">
            Reset
          </button>
          <button onClick={increment} aria-label="Increase progress by 10">
            +10
          </button>
        </div>

        <p className={styles.hint}>
          Current value passed to component: <strong>{progress}</strong>
        </p>
      </section>

      <section className={styles.card} aria-label="Edge case demos">
        <h2 className={styles.subtitle}>Edge cases</h2>
        <div className={styles.edgeCases}>
          <div>
            <p>value=0</p>
            <ProgressBar value={0} label="Zero percent" />
          </div>
          <div>
            <p>value=50</p>
            <ProgressBar value={50} label="Half complete" />
          </div>
          <div>
            <p>value=100</p>
            <ProgressBar value={100} label="Fully complete" />
          </div>
          <div>
            <p>value=-20 (should clamp to 0)</p>
            <ProgressBar value={-20} label="Below minimum" />
          </div>
          <div>
            <p>value=150 (should clamp to 100)</p>
            <ProgressBar value={150} label="Above maximum" />
          </div>
        </div>
      </section>
    </main>
  )
}
