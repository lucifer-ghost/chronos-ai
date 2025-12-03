import React, { useState, useEffect } from 'react';

interface TypingTextProps {
  text: string;
  speed?: number;
  className?: string;
  delay?: number;
}

export const TypingText: React.FC<TypingTextProps> = ({ 
  text, 
  speed = 30, 
  className = '',
  delay = 0 
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    // Reset state
    setDisplayedText('');
    setIsTyping(false);

    let typingInterval: any;
    
    // Start delay
    const startTimeout = setTimeout(() => {
      setIsTyping(true);
      let index = 0;
      
      typingInterval = setInterval(() => {
        if (index < text.length) {
          // Use slice ensures correct characters are taken even if interval jitters
          setDisplayedText(text.slice(0, index + 1));
          index++;
        } else {
          clearInterval(typingInterval);
          setIsTyping(false);
        }
      }, speed);

    }, delay);

    return () => {
      clearTimeout(startTimeout);
      clearInterval(typingInterval);
    };
  }, [text, speed, delay]);

  return (
    <p className={`${className} inline-block`}>
      {displayedText}
      <span className={`inline-block w-[0.6em] h-[1em] bg-cyan-400 align-middle ml-1 ${isTyping ? 'opacity-100' : 'animate-blink'}`}></span>
    </p>
  );
};