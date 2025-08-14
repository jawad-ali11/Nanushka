export default function GivingBack({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className=" prose    max-w-none prose-headings:text-xs  md:prose-headings:text-base prose-headings:uppercase prose-headings:tracking-[0.512px] prose-headings:font-light prose-h3:mb-[13.28px]  prose-h3:mt-3 prose-h2:mt-16 lgPlus:prose-h2:mt-5
    prose-headings:text-[#1e1e20] prose-headings:text-center
    prose-p:text-[11px] prose-p:leading-[1.6]  prose-p:font-light prose-p:text-[#1e1e20] prose-p:tracking-[0.352px] prose-p:text-center   prose-p:mt-0 "
    >
      {children}
    </div>
  );
}
