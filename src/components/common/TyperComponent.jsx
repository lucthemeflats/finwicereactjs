import React, { useEffect, useRef, useState } from "react";

const defaultStrings = ["Bank Account", "Web Payment", "Android & iOS"];

export default function TyperComponent({
  className = "theme-gradient",
  strings = defaultStrings,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const wrapperRef = useRef(null);
  const stringRefs = useRef(strings.map(() => React.createRef()));

  useEffect(() => {
    const updateWidth = () => {
      const activeEl = stringRefs.current[activeIndex]?.current;
      if (wrapperRef.current && activeEl) {
        wrapperRef.current.style.width = activeEl.scrollWidth + "px";
      }
    };

    // Initial width set
    const timeout = setTimeout(updateWidth, 10);

    const interval = setInterval(() => {
      if (wrapperRef.current) wrapperRef.current.style.width = "0px";

      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % strings.length);
        setTimeout(updateWidth, 10); // Wait for DOM update
      }, 600);
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [activeIndex, strings.length]);

  return (
    <span ref={wrapperRef} className="cd-words-wrapper typeanimation">
      {strings.map((text, i) => (
        <span
          key={i}
          ref={stringRefs.current[i]}
          className={`${className} ${
            activeIndex === i ? "is-visible" : "is-hidden"
          }`}
        >
          {text}
        </span>
      ))}
    </span>
  );
}
