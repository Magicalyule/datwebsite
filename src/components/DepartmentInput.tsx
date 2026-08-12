import React, { useEffect, useId, useRef, useState } from 'react';
import { Department } from '../constants/departments';
import { getDepartmentSuggestions, isValidDepartment, resolveDepartment } from '../utils/departments';

interface DepartmentInputProps {
  id?: string;
  value: string;
  onChange: (value: Department | '') => void;
  required?: boolean;
  className?: string;
}

export default function DepartmentInput({
  id,
  value,
  onChange,
  required = false,
  className = '',
}: DepartmentInputProps) {
  const listboxId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const [inputValue, setInputValue] = useState(value);
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const suggestions = getDepartmentSuggestions(inputValue);
  const isResolved = isValidDepartment(value);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [inputValue]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const applyDepartment = (department: Department) => {
    setInputValue(department);
    onChange(department);
    setIsOpen(false);
  };

  const autocorrectInput = () => {
    const resolved = resolveDepartment(inputValue);
    if (resolved) {
      applyDepartment(resolved);
      return;
    }

    setInputValue(value);
    onChange('');
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value;
    setInputValue(nextValue);
    setIsOpen(true);

    if (isValidDepartment(nextValue)) {
      onChange(nextValue);
      return;
    }

    onChange('');
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      setIsOpen(true);
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlightedIndex((current) => Math.min(current + 1, suggestions.length - 1));
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlightedIndex((current) => Math.max(current - 1, 0));
      return;
    }

    if (event.key === 'Enter' && suggestions[highlightedIndex]) {
      event.preventDefault();
      applyDepartment(suggestions[highlightedIndex]);
      return;
    }

    if (event.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <input
        required={required}
        type="text"
        id={id}
        role="combobox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-autocomplete="list"
        value={inputValue}
        onChange={handleInputChange}
        onFocus={() => setIsOpen(true)}
        onBlur={() => {
          window.setTimeout(() => {
            autocorrectInput();
            setIsOpen(false);
          }, 120);
        }}
        onKeyDown={handleKeyDown}
        placeholder="Start typing your department..."
        autoComplete="off"
        className={className}
      />

      {isOpen && suggestions.length > 0 && (
        <ul
          id={listboxId}
          role="listbox"
          className="absolute z-20 mt-2 max-h-56 w-full overflow-y-auto border border-white/10 bg-[#111111] shadow-2xl"
        >
          {suggestions.map((department, index) => (
            <li key={department} role="option" aria-selected={highlightedIndex === index}>
              <button
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => applyDepartment(department)}
                className={`w-full px-4 py-3 text-left text-sm transition-colors ${
                  highlightedIndex === index
                    ? 'bg-[#9b87f5]/20 text-[#9b87f5]'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {department}
              </button>
            </li>
          ))}
        </ul>
      )}

      {inputValue && !isResolved && (
        <p className="mt-2 text-[10px] uppercase tracking-widest text-amber-400/80">
          Choose a department from the list.
        </p>
      )}
    </div>
  );
}
