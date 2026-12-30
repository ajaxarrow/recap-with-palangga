// The day a memory happened, like a rubber stamp in the corner of the card.
export default function DateStamp({ date, className = "" }: { date: string; className?: string }) {
  return (
    <span className={`inline-block -rotate-3 rounded-[5px] border-[1.5px] border-current p-[2px] leading-none ${className}`}>
      <span className="block rounded-[3px] border border-current/50 px-2 py-1 text-[15px] italic tabular-nums">{date}</span>
    </span>
  );
}
