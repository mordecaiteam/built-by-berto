import React from 'react'

// A row of radio buttons styled as tiles. Native inputs keep arrow keys and screen readers working.
export function Choice({ legend, hideLegend, name, options, value, onChange, className = '', invalid, describedBy }) {
  return <fieldset className={'choice ' + className} aria-describedby={describedBy}>
    <legend className={hideLegend ? 'sr-only' : 'field-label'}>{legend}</legend>
    <div className="choice-options">
      {options.map((option) => <label key={option.id} className="choice-option">
        <input type="radio" name={name} value={option.id} checked={value === option.id} aria-invalid={invalid || undefined} onChange={() => onChange(option.id)} />
        <span>{option.label}</span>
      </label>)}
    </div>
  </fieldset>
}
