import { ArrowUp } from 'lucide-react';
import styles from './Stepper.module.css';

export default function Stepper({
  steps = [],
  currentStep = 1,
  completedStep = 0,
  className = '',
}) {
  return (
    <div className={`${styles.stepperContainer} ${className}`}>
      <div className={styles.stepsWrapper}>
        {steps.map((stepLabel, index) => {
          const stepNumber = index + 1;
          const isCompleted =
            stepNumber < currentStep || stepNumber <= completedStep;
          const isActive = stepNumber === currentStep;
          const isPassed = stepNumber <= currentStep;

          return (
            <div key={stepNumber} className={styles.stepItem}>
              {/* Line Connector */}
              {index > 0 && (
                <div
                  className={`${styles.line} ${
                    isPassed ? styles.activeLine : ''
                  }`}
                />
              )}

              {/* Circle Indicator */}
              <div
                className={`${styles.circle} ${
                  isCompleted
                    ? styles.completedCircle
                    : isActive
                      ? styles.activeCircle
                      : styles.inactiveCircle
                }`}
              >
                {isCompleted ? (
                  <ArrowUp size={16} />
                ) : (
                  <span>{stepNumber}</span>
                )}
              </div>

              {/* Step Label */}
              <span
                className={`${styles.stepText} ${
                  isPassed ? styles.activeText : ''
                }`}
              >
                {stepLabel}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
