import { useId, useState } from 'react';
import { Package, Building2 } from 'lucide-react';
import styles from './ChartCard.module.css';

export default function ChartCard({
  title,
  value,
  data = [],
  labels = [],
  isRuangan = false,
  animationDelay = 0,
}) {
  const [activePoint, setActivePoint] = useState(null);
  const maxVal = Math.max(...data, 1);
  const minVal = Math.min(...data, 0);
  const range = maxVal - minVal || 1;
  const gradientId = `grad-${useId().replace(/:/g, '')}`;

  // Generate SVG smooth curve line points
  const pointsList = data.map((val, idx) => {
    const x = data.length === 1 ? 150 : (idx / (data.length - 1)) * 260 + 20;
    const y = 150 - ((val - minVal) / range) * 120;
    return { x, y };
  });

  const getCurvedPath = (pts) => {
    if (pts.length === 0) return '';
    let d = `M ${pts[0].x},${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cpX = (p0.x + p1.x) / 2;
      d += ` C ${cpX},${p0.y} ${cpX},${p1.y} ${p1.x},${p1.y}`;
    }
    return d;
  };

  const linePathD = getCurvedPath(pointsList);

  const areaPathD = pointsList.length
    ? `${linePathD} L 280,170 L 20,170 Z`
    : '';

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div>
          <span className={styles.title}>{title}</span>
          <h3 className={styles.value}>{value}</h3>
        </div>
        <div className={styles.iconBox}>
          {isRuangan ? <Building2 size={20} /> : <Package size={20} />}
        </div>
      </div>

      <div className={styles.chartWrapper}>
        <svg className={styles.svgChart} viewBox="0 0 300 180">
          {/* Area Fill Gradient */}
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor="var(--color-secondary)"
                stopOpacity="0.3"
              />
              <stop
                offset="100%"
                stopColor="var(--color-secondary)"
                stopOpacity="0.03"
              />
            </linearGradient>
          </defs>

          {/* Area gradient */}
          {areaPathD && (
            <path
              d={areaPathD}
              fill={`url(#${gradientId})`}
              className={styles.animatedArea}
              style={{
                animationDelay: `${animationDelay + 0.3}s`,
              }}
            />
          )}

          {/* Garis chart */}
          {linePathD && (
            <path
              d={linePathD}
              fill="none"
              stroke="var(--color-secondary)"
              strokeWidth="3.5"
              strokeLinecap="round"
              pathLength="1"
              className={styles.animatedLine}
              style={{
                animationDelay: `${animationDelay}s`,
              }}
            />
          )}

          {/* Titik chart */}
          {pointsList.map((pt, idx) => (
            <circle
              key={idx}
              cx={pt.x}
              cy={pt.y}
              r={activePoint?.index === idx ? 6 : 4.5}
              className={
                activePoint?.index === idx ? styles.dotActive : styles.dot
              }
              fill={
                activePoint?.index === idx ? 'var(--color-secondary)' : '#FFF'
              }
              stroke="#000"
              strokeWidth="2"
              onMouseEnter={() =>
                setActivePoint({
                  x: pt.x,
                  y: pt.y,
                  value: data[idx],
                  index: idx,
                })
              }
              onMouseLeave={() => setActivePoint(null)}
            />
          ))}

          {/* Tooltip */}
          {activePoint && (
            <g transform={`translate(${activePoint.x}, ${activePoint.y - 12})`}>
              <rect
                x="-35"
                y="-26"
                width="70"
                height="22"
                rx="6"
                className={styles.tooltipRect}
              />
              <text y="-11" className={styles.tooltipText}>
                {activePoint.value} {isRuangan ? 'Ruangan' : 'Produk'}
              </text>
            </g>
          )}
        </svg>

        <div className={styles.labelsRow}>
          {labels.map((label, idx) => (
            <span key={idx} className={styles.label}>
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
