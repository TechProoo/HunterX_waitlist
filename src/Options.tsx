import type { Choice } from './content'

interface Props {
  choice: Choice
  value: string
  onChange: (value: string) => void
  error?: string
  /** Side by side for short options. */
  row?: boolean
}

export function Options({ choice, value, onChange, error, row }: Props) {
  return (
    <fieldset className="field rise" aria-describedby={error ? `${choice.id}-error` : undefined}>
      <legend>{choice.text}</legend>
      <div className={row ? 'options row' : 'options'}>
        {choice.options.map((o) => (
          <label key={o}>
            <input type="radio" name={choice.id} value={o} checked={value === o} onChange={() => onChange(o)} />
            {o}
          </label>
        ))}
      </div>
      {error && <em id={`${choice.id}-error`}>{error}</em>}
    </fieldset>
  )
}
