import type { ReactNode } from 'react'

interface Props {
  icon: ReactNode
}

const WalletIllustration = ({ icon }: Props) => (
  <div className="relative h-[112px] w-[184px]" aria-hidden="true">
    <svg
      viewBox="0 0 184 112"
      fill="none"
      className="absolute inset-0 size-full"
    >
      <ellipse cx="17" cy="46" rx="18" ry="9" fill="white" />
      <ellipse cx="163" cy="89" rx="21" ry="10" fill="white" />
      <path d="M38 34 L40 22 Q41 18 46 18 L143 12 V34 Z" fill="#12392A" />
      <rect
        x="31.5"
        y="31.5"
        width="111"
        height="76"
        rx="14"
        fill="#D0E8DA"
        stroke="#12392A"
        strokeWidth="5"
      />
      <rect
        x="112.5"
        y="57.5"
        width="34"
        height="21"
        rx="10.5"
        fill="white"
        stroke="#12392A"
        strokeWidth="4"
      />
      <circle cx="123" cy="68" r="3.5" fill="#12392A" />
    </svg>

    <span className="absolute left-[119px] top-0 grid size-11 place-items-center rounded-full border-4 border-white bg-[#12392A] text-white">
      {icon}
    </span>
  </div>
)

export default WalletIllustration