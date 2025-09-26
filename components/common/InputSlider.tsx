import React, { useState, useEffect } from 'react';
import Tooltip from './Tooltip';

interface InputSliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
  unit?: string;
  tooltipText: string;
}

const InputSlider: React.FC<InputSliderProps> = ({ label, value, onChange, min, max, step, unit = '', tooltipText }) => {
  const [inputValue, setInputValue] = useState(value.toString());

  // When the parent component's value changes (e.g., from the slider),
  // update our local state to match.
  useEffect(() => {
    setInputValue(value.toString());
  }, [value]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputValue(val); // Update local state to show what user is typing

    // If the input is a valid number, propagate the change up immediately.
    // This allows the slider to move as the user types.
    const newValue = parseFloat(val);
    if (!isNaN(newValue)) {
      onChange(newValue);
    }
  };

  const handleBlur = () => {
    // When the user leaves the input field, validate and clamp the value.
    let numericValue = parseFloat(inputValue);

    if (isNaN(numericValue) || inputValue.trim() === '') {
      // If empty or invalid, reset to the min value.
      numericValue = min;
    } else if (numericValue < min) {
      // If below min, clamp to min.
      numericValue = min;
    } else if (numericValue > max) {
      // If above max, clamp to max.
      numericValue = max;
    }
    
    // Update parent and local state to the final, validated value.
    onChange(numericValue);
    setInputValue(numericValue.toString());
  };


  return (
    <div className="space-y-2">
      <label className="flex items-center text-sm font-medium text-text-secondary">
        {label}
        <Tooltip text={tooltipText} />
      </label>
      <div className="flex items-center gap-4">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="w-full form-range"
        />
        <div className="flex items-center bg-background-primary border border-card-border rounded-md">
          <input
            type="number"
            value={inputValue}
            onChange={handleInputChange}
            onBlur={handleBlur}
            // We remove min/max here to allow the user to freely type
            // before we validate the value on blur.
            className="w-24 bg-transparent text-text-primary font-semibold p-2 text-right focus:outline-none"
          />
          {unit && <span className="text-text-secondary pr-2">{unit}</span>}
        </div>
      </div>
    </div>
  );
};

export default InputSlider;
