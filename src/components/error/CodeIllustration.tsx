interface Props {
  code: string // contoh '500'; digit tengah diganti koin
}

const DIGIT =
  'text-[104px] font-extrabold leading-none tracking-tighter text-[#12392A]'

const CodeIllustration = ({ code }: Props) => (
  <div className="flex items-center gap-2" aria-hidden="true">
    <span className={DIGIT}>{code.charAt(0)}</span>

    <span className="grid size-[86px] place-items-center rounded-full border-[9px] border-[#12392A] bg-[#D0E8DA]">
      <span className="grid size-[54px] place-items-center rounded-full border-2 border-[#12392A] bg-white text-xl font-extrabold text-[#12392A]">
        Rp
      </span>
    </span>

    <span className={DIGIT}>{code.charAt(code.length - 1)}</span>
  </div>
)

export default CodeIllustration