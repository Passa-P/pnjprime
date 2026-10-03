import styles from './Stepper.module.css';

export default function Stepper({ steps = [], currentStep = 1 }) {
  return (
    <div className={styles.stepperContainer}>
      <div className={styles.labelTop}>
        Langkah {currentStep} dari {steps.length}
      </div>
      <div className={styles.stepsWrapper}>
        {steps.map((stepLabel, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber <= currentStep;

          return (
            <div key={stepNumber} className={styles.stepItem}>
              <div
                className={`${styles.progressBar} ${
                  isActive ? styles.activeBar : ''
                }`}
              />
              <span
                className={`${styles.stepText} ${
                  isActive ? styles.activeText : ''
                }`}
              >
                {stepNumber}. {stepLabel}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
