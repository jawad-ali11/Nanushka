export default function Privacy({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="prose border-b pb-7 max-w-none prose-h1:mt-[138px] prose-h1:mb-[17px]  prose-headings:text-[#1e1e20] prose-h1:uppercase prose-h1:tracking-[0.6px] prose-h1:text-base prose-h1:font-light
         prose-p:text-[11px]  prose-p:text-[#1e1e20] prose-p:tracking-[0.352px] prose-p:leading-[1.6] prose-p:mt-0 prose-p:mb-[12px]  prose-p:font-light
        prose-a:font-light prose-a:underline-offset-[3px]
        prose-h2:text-base prose-h2:text-[#1e1e20] prose-h2:font-light prose-h2:tracking-[0.6px] prose-h2:mb-[14px]
        prose-h3:text-[11px] prose-h3:mt-0  prose-h3:tracking-[0.352px] prose-h3:uppercase prose-h3:font-light
       prose-tr:tracking-[0.352px]
       prose-h5:mb-0 
    ">
      {children}
    </div>
  );
}
