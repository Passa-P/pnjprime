import { useEffect, useState } from 'react';

export default function useResponsiveColumns(breakpoints) {
  const getColumns = () => {
    const width = window.innerWidth;

    return (
      breakpoints.find((item) => width <= item.maxWidth)?.columns ??
      breakpoints[breakpoints.length - 1].columns
    );
  };

  const [columns, setColumns] = useState(getColumns);

  useEffect(() => {
    const updateColumns = () => setColumns(getColumns());

    window.addEventListener('resize', updateColumns);

    return () => window.removeEventListener('resize', updateColumns);
  }, [breakpoints]);

  return columns;
}