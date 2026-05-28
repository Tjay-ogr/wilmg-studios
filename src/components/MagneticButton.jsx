import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function MagneticButton({ children, href = '#contact', variant = 'solid' }) {
  const ref = useRef(null);

  const handleMove = (event) => {
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    element.style.transform = `translate(${x * 0.16}px, ${y * 0.22}px)`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.transform = 'translate(0, 0)';
  };

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={`magnetic-button ${variant === 'ghost' ? 'magnetic-button--ghost' : ''}`}
    >
      {children}
      <ArrowUpRight size={16} />
    </a>
  );
}
