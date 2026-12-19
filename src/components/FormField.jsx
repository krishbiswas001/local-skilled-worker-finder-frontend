import { Input } from '@/components/ui/input'

function FormField({ label, name, error, ...props }) {
  return (
    <div className="space-y-1">
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      <Input id={name} name={name} aria-invalid={!!error} {...props} />
      {error && <p className="text-sm text-[#A6432D]">{error}</p>}
    </div>
  )
}

export default FormField
