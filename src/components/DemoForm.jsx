import { useId, useRef, useState } from 'react'

const fields = [
  { key: 'name', label: 'Name', max: 80, placeholder: 'Your name', validate: (value) => value.trim().length < 2 && 'Enter at least 2 characters.' },
  { key: 'email', label: 'Email', max: 254, placeholder: 'you@example.com', validate: (value) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) && 'Enter a valid email address.' },
  { key: 'message', label: 'Message', max: 300, placeholder: 'What would you like to share?', validate: (value) => value.trim().length < 10 && 'Enter at least 10 characters.' },
]
const empty = { name: '', email: '', message: '' }

export function DemoForm({ contact = false }) {
  const id = useId()
  const form = useRef(null)
  const [values, setValues] = useState(empty)
  const [touched, setTouched] = useState({})
  const [complete, setComplete] = useState(false)
  const errors = Object.fromEntries(fields.map(({ key, validate }) => [key, validate(values[key])]))

  function submit(event) {
    event.preventDefault()
    setTouched({ name: true, email: true, message: true })
    const invalid = fields.find(({ key }) => errors[key])
    setComplete(!invalid)
    if (invalid) form.current.elements.namedItem(invalid.key).focus()
  }

  function reset(event) {
    event.preventDefault()
    setValues(empty)
    setTouched({})
    setComplete(false)
    form.current.elements.namedItem('name').focus()
  }

  return (
    <form ref={form} className="demo-form" noValidate onSubmit={submit} onReset={reset} aria-describedby={id + '-notice'}>
      <p className="form-notice" id={id + '-notice'}>{contact ? 'Contact form demo. Delivery is unavailable until a service is configured.' : 'Try with sample values. Entries stay in this form until you reset it or leave.'}</p>
      {fields.map(({ key, label, max, placeholder }) => {
        const fieldId = id + '-' + key
        const error = touched[key] && errors[key]
        const props = {
          id: fieldId, name: key, placeholder, maxLength: max, required: true,
          value: values[key], 'aria-invalid': Boolean(error),
          'aria-describedby': [error && fieldId + '-error', key === 'message' && fieldId + '-count'].filter(Boolean).join(' ') || undefined,
          onBlur: () => setTouched((previous) => ({ ...previous, [key]: true })),
          onChange: (event) => {
            setValues({ ...values, [key]: event.target.value })
            setTouched({ ...touched, [key]: true })
            setComplete(false)
          },
        }
        return <div className="field" key={key}>
          <label htmlFor={fieldId}>{label}</label>
          {key === 'message' ? <textarea {...props} rows="4" /> : <input {...props} type={key === 'email' ? 'email' : 'text'} autoComplete={contact ? key : 'off'} />}
          {key === 'message' && <small className="count" id={fieldId + '-count'}>{values[key].length} / {max} characters</small>}
          <div className="error" aria-live="polite">{error && <small id={fieldId + '-error'}>{error}</small>}</div>
        </div>
      })}
      <div className="button-row">
        <button type="submit" className="button primary">{contact ? 'Validate message' : 'Check form'} <span aria-hidden="true">↗</span></button>
        <button type="reset" className="button outline">Reset</button>
      </div>
      <div role="status">{complete && <p className="success">{contact ? 'Validation passed. This demo has no message delivery.' : 'All fields passed validation.'}</p>}</div>
    </form>
  )
}
