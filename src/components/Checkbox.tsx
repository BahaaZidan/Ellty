type CheckboxProps = {
  label: string
  checked: boolean
  indeterminate?: boolean
  onToggle: () => void
  ariaLabel?: string
}

export function Checkbox({
  label,
  checked,
  indeterminate = false,
  onToggle,
  ariaLabel,
}: CheckboxProps) {
  const stateClass = indeterminate
    ? 'border-[#c7c7c7] bg-[#f2f2f2]'
    : checked
      ? 'border-[#1e86ff] bg-[#1e86ff] shadow-[0_1px_4px_rgba(0,0,0,0.25)]'
      : 'border-[#c7c7c7] bg-white'

  return (
    <label className="group flex w-full items-center justify-between cursor-pointer select-none">
      <span className="text-[15px] leading-[22px] text-[#4a4a4a]">{label}</span>
      <span className="relative h-6 w-6">
        <input
          type="checkbox"
          checked={checked}
          onChange={onToggle}
          aria-label={ariaLabel ?? label}
          aria-checked={indeterminate ? 'mixed' : checked}
          className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
        <span
          aria-hidden
          className={`absolute inset-0 rounded-[4px] border shadow-[0_1px_4px_rgba(0,0,0,0.15)] transition-colors ${stateClass}`}
        >
          {checked && !indeterminate && (
            <svg
              viewBox="0 0 20 20"
              className="absolute left-[2px] top-[2px] h-[16px] w-[16px]"
            >
              <path
                d="M5 10.5 8.5 14 15 6"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
          {indeterminate && (
            <span className="absolute left-1.5 top-1/2 h-[3px] w-3 -translate-y-1/2 rounded-[2px] bg-[#a8a8a8]" />
          )}
        </span>
      </span>
    </label>
  )
}
