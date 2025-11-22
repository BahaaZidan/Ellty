type PrimaryButtonProps = {
  label: string
  onClick?: () => void
}

export function PrimaryButton({ label, onClick }: PrimaryButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full h-11 rounded-[4px] border border-[#f7c600] bg-[#ffcb2f] text-[15px] font-medium text-[#7d5b00] shadow-[0_2px_6px_rgba(0,0,0,0.18)] transition-[transform,box-shadow] hover:shadow-[0_3px_8px_rgba(0,0,0,0.2)] active:translate-y-[1px]"
    >
      {label}
    </button>
  )
}
