export type LegalSection = {
  title: string;
  body: string;
};

type LegalDocumentProps = {
  id: string;
  title: string;
  updatedAt: string;
  description: string;
  sections: LegalSection[];
};

export const LegalDocument = ({
  id,
  title,
  updatedAt,
  description,
  sections,
}: LegalDocumentProps) => {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mx-auto w-full max-w-[1100px] px-6 pt-10 pb-16 max-md:pt-8 max-md:pb-12"
    >
      <span className="inline-flex rounded-[20px] border border-solid border-[#dce6e0] bg-white px-[14px] py-[7px] font-['Plus_Jakarta_Sans-Bold',Helvetica] text-[12px] font-bold text-[#0e4430]">
        Terakhir diperbarui: {updatedAt}
      </span>
      <h1
        id={`${id}-title`}
        className="mt-[13px] font-['Plus_Jakarta_Sans-Bold',Helvetica] text-[48px] font-bold leading-[52.8px] tracking-normal text-[#0d452f] max-md:text-[32px] max-md:leading-9 max-md:tracking-[-0.8px]"
      >
        {title}
      </h1>
      <p className="mt-[13px] max-w-[620px] whitespace-pre-line max-md:whitespace-normal font-['Plus_Jakarta_Sans-Medium',Helvetica] text-[17px] font-normal leading-[27.2px] text-[#4b5f55] max-md:max-w-none">
        {description}
      </p>

      <article className="mt-8 flex flex-col gap-[28px] rounded-[20px] border border-[#dce9e1] bg-white p-10 shadow-[0px_8px_12px_#0e443014] max-md:p-5 max-md:gap-5 max-md:rounded-[22px]">
        {sections.map((section, index) => (
          <section
            key={section.title}
            aria-labelledby={`${id}-section-${index}`}
          >
            <h2
              id={`${id}-section-${index}`}
              className="font-['Plus_Jakarta_Sans-Bold',Helvetica] text-[20px] font-bold text-[#0e4430]"
            >
              {index + 1}. {section.title}
            </h2>
            <p className="mt-2 font-['Plus_Jakarta_Sans-Medium',Helvetica] text-[16px] font-normal leading-[27.2px] text-[#4b5f55]">
              {section.body}
            </p>
          </section>
        ))}
      </article>
    </section>
  );
};