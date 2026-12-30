import { useCallback, useEffect, useState } from 'react';

export const useContainerWidth = (threshold: number) => {
  const [node, setNode] = useState<HTMLDivElement | null>(null);
  const [isNarrow, setIsNarrow] = useState(false);
  const containerRef = useCallback((nextNode: HTMLDivElement | null) => {
    setNode(nextNode);
  }, []);

  useEffect(() => {
    if (!node) return;
    const update = (width: number) => setIsNarrow(width <= threshold);
    update(node.getBoundingClientRect().width);
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) update(entry.contentRect.width);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [node, threshold]);

  return { containerRef, isNarrow };
};
