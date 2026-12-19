import { useEffect, useRef, useState } from "react";

export default function Reveal({ delay = 0, children }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShown(true); obs.disconnect(); }
    }, { threshold: 0.12 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={"rv" + (shown ? " in" : "")} style={{ transitionDelay: delay + "ms" }}>
      {children}
    </div>
  );
}
