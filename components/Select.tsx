import React from 'react';

interface SelectProps {
  label: string;
  name: string;
  value: string | number;
  onChange: (name: string, value: string | number) => void;
  options: (string | number)[];
  className?: string;
}

export const Select: React.FC<SelectProps> = ({ label, name, value, onChange, options, className = '' }) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    const isNumericSelect = options.some(o => typeof o === 'number');

    if (isNumericSelect) {
      if (val === '') {
        onChange(name, '');
      } else {
        onChange(name, parseInt(val, 10));
      }
    } else {
      onChange(name, val);
    }
  };

  return (
    <div className={`flex flex-col space-y-1 ${className}`}>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={handleChange}
        className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-white border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md shadow-sm text-gray-900"
      >
        <option value="">-- Select --</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {String(option)}
          </option>
        ))}
      </select>
    </div>
  );
};