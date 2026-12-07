import type { HTMLInputTypeAttribute } from 'react'

export interface FormFieldOption {
  value: string
  label: string
}

interface FormFieldProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  control?: 'input' | 'select' | 'textarea'
  type?: HTMLInputTypeAttribute
  placeholder?: string
  autoComplete?: string
  options?: readonly FormFieldOption[]
  rows?: number
  required?: boolean
  maxLength?: number
  min?: number
  max?: number
  onBlur?: () => void
}

function FormField({
  id,
  label,
  value,
  onChange,
  error,
  control = 'input',
  type = 'text',
  placeholder,
  autoComplete,
  options = [],
  rows = 5,
  required = true,
  maxLength,
  min,
  max,
  onBlur,
}: FormFieldProps) {
  const controlClass = `w-full rounded-xl border bg-white px-4 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-primary ${
    error ? 'border-danger' : 'border-line'
  } ${control === 'textarea' ? 'min-h-32 py-3 leading-6' : 'h-12'}`

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-ink"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-danger">
            *
          </span>
        )}
      </label>
      {control === 'textarea' ? (
        <textarea
          id={id}
          name={id}
          rows={rows}
          maxLength={maxLength}
          value={value}
          placeholder={placeholder}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={controlClass}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
        />
      ) : control === 'select' ? (
        <select
          id={id}
          name={id}
          value={value}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={controlClass}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
        >
          <option value="" disabled>
            {placeholder ?? 'Choose an option'}
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          min={min}
          max={max}
          maxLength={maxLength}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={controlClass}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
        />
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
