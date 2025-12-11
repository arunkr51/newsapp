import React, { useEffect, useRef, useState } from "react";

export default function LazyImage({ src, alt, className, style }) {
  const imgRef = useRef();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (imgRef.current) observer.observe(imgRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <img
      ref={imgRef}
      src={
        isVisible
          ? src || "https://via.placeholder.com/400x250?text=No+Image"
          : "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="
      }
      alt={alt}
      className={className}
      style={{
        ...style,
        backgroundColor: "#e0e0e0",
        transition: "opacity 0.4s ease-in-out",
        opacity: isVisible ? 1 : 0.3,
      }}
    />
  );
}
