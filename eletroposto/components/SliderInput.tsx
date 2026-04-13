import React, { useState, useEffect, useRef } from 'react';

interface SliderInputProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
  formatFn?: (val: number) => string;
  inputWidth?: string; // Prop to control width precisely
}

export const SliderInput: React.FC<SliderInputProps> = ({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
  formatFn,
  inputWidth = 'w-24' // Compact default (96px)
}) => {
  const [inputValue, setInputValue] = useState<string>('');
  const [isEditing, setIsEditing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isEditing) {
      if (formatFn) {
        setInputValue(formatFn(value));
      } else {
        setInputValue(`${value}`);
      }
    }
  }, [value, formatFn, isEditing]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleBlur = () => {
    setIsEditing(false);
    let rawValue = inputValue;

    if (formatFn) {
       rawValue = rawValue.replace(/[R$\s.]/g, '').replace(',', '.');
    } else {
       if (unit) rawValue = rawValue.replace(unit, '').trim();
    }

    const numericValue = parseFloat(rawValue);

    if (!isNaN(numericValue)) {
      const clamped = Math.min(Math.max(numericValue, min), max);
      onChange(clamped);
      if (formatFn) setInputValue(formatFn(clamped));
      else setInputValue(`${clamped}`);
    } else {
      if (formatFn) setInputValue(formatFn(value));
      else setInputValue(`${value}`);
    }
  };

  const handleFocus = () => {
    setIsEditing(true);
    if (formatFn) {
       inputRef.current?.select();
    } else {
       setInputValue(value.toString());
       setTimeout(() => inputRef.current?.select(), 10);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') inputRef.current?.blur();
  };

  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="mb-5 group">
      <div className="flex justify-between items-center mb-2 gap-3">
        <label className="text-xs font-semibold text-gray-400 group-hover:text-white transition-colors truncate uppercase tracking-wider">{label}</label>
        
        <div className="relative flex-shrink-0">
           <input
             ref={inputRef}
             type="text"
             value={!isEditing && !formatFn && unit ? `${inputValue} ${unit}` : inputValue}
             onChange={handleInputChange}
             onBlur={handleBlur}
             onFocus={handleFocus}
             onKeyDown={handleKeyDown}
             className={`text-primary font-bold text-base bg-white/5 border border-white/5 rounded-lg text-center focus:border-primary/50 focus:bg-white/10 focus:outline-none transition-all py-1 shadow-inner ${inputWidth}`}
           />
        </div>
      </div>
      <div className="relative h-4 flex items-center">
        <div className="absolute w-full h-1 bg-white/10 rounded-full overflow-hidden">
             <div 
                className="h-full bg-primary/80 transition-all duration-100 ease-out" 
                style={{ width: `${percentage}%` }} 
             />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="relative z-10 w-full opacity-100"
        />
      </div>
    </div>
  );
};