import React from 'react'

export default function RegisterField({ name, label, type = 'text', autoComplete, placeholder, value, error, onChange, children }) {
  const id = `register-${name}`
  return <div className="registration-field">
    <label htmlFor={id}>{label} <span aria-hidden="true">*</span></label>
    <div className="registration-input-wrap">
      <input id={id} name={name} type={type} autoComplete={autoComplete} placeholder={placeholder} value={value}
        onChange={onChange} required aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined}
        className={`form-control${error ? ' is-invalid' : ''}${children ? ' with-toggle' : ''}`} />
      {children}
    </div>
    {error && <small id={`${id}-error`} className="registration-error">{error}</small>}
  </div>
}
