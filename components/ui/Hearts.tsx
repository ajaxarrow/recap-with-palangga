// Small hand-drawn hearts.
export const HEART_PATH =
  "M12 20.6C10.4 19.4 3.2 14.7 2.7 9.4 2.4 6.2 4.6 3.9 7.3 3.9c2.1 0 3.8 1.3 4.6 3.4.9-2.2 2.8-3.6 5-3.5 2.800.1 4.700 2.600 4.400 5.600-.5 5.100-7.100 9.700-9.300 11.200Z";

export function Heart({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d={HEART_PATH} />
    </svg>
  );
}

export function DoodleHeart({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 40 36"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    >
      <path d="M19 32C10 25 3.500 19 4 11.500 4.400 6.500 8 4 11.500 4.500c4 .5 6.500 3.500 8 7 1-4 4.500-7.500 9-7.200 4.500.4 8 4 7.500 9C35 21 27 27 17.500 33.500" />
    </svg>
  );
}

export function Divider({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`flex items-center justify-center text-rose ${className}`}>
      <DoodleHeart className="h-5 w-6" />
    </div>
  );
}
