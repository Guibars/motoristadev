import React, { useState, useEffect } from 'react';

interface TypewriterProps {
  text: string;
  speed?: number;
  pause?: number;
}

export const Typewriter: React.FC<TypewriterProps> = ({ text, speed = 100, pause = 2000 }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    const handleType = () => {
      const currentText = text;
      const isFullText = displayedText === currentText;
      const isEmpty = displayedText === '';

      if (!isDeleting && isFullText) {
        timer = setTimeout(() => setIsDeleting(true), pause);
      } else if (isDeleting && isEmpty) {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      } else {
        const nextText = isDeleting
          ? currentText.substring(0, displayedText.length - 1)
          : currentText.substring(0, displayedText.length + 1);

        setDisplayedText(nextText);
        timer = setTimeout(handleType, isDeleting ? speed / 2 : speed);
      }
    };

    timer = setTimeout(handleType, 100);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, text, speed, pause, loopNum]);

  return (
    <span className="border-r-2 border-primary animate-pulse pr-1">
      {displayedText}
    </span>
  );
};