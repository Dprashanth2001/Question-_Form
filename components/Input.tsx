import React from 'react';

interface InputProps {
  label: string;
  name: string;
  value: string | number;
  onChange: (name: string, value: string | number) => void;
  type?: 'text' | 'number' | 'time';
  className?: string;
  placeholder?: string;
  readOnly?: boolean;
}

export const Input: React.FC<InputProps> = ({ label, name, value, onChange, type = 'text', className = '', placeholder, readOnly = false }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (readOnly) return;
    const val = type === 'number' ? (e.target.value === '' ? '' : parseFloat(e.target.value)) : e.target.value;
    onChange(name, val);
  };
  
  const baseClasses = "mt-1 block w-full px-3 py-2 border rounded-md shadow-sm sm:text-sm";
  const readOnlyContentClasses = "bg-gray-100 border-gray-200 text-gray-600 cursor-default min-h-[42px]";
  const editableInputClasses = "bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500";

  return (
    <div className={`flex flex-col space-y-1 ${className}`}>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      {readOnly ? (
        <div
          id={name}
          className={`${baseClasses} ${readOnlyContentClasses}`}
        >
          {value}
        </div>
      ) : (
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={handleChange}
          readOnly={readOnly}
          className={`${baseClasses} ${editableInputClasses}`}
          step={type === 'number' ? 'any' : undefined}
          placeholder={placeholder}
        />
      )}
    </div>
  );
};
