import { useLayoutEffect, useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';

export function InquirySaved({ onReset, resetLabel }: { onReset: () => void; resetLabel: string }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => heading.current?.focus(), []);

  return (
    <div data-motion-enter className="mt-6 space-y-4 rounded-xl border border-[#CFE0D8] bg-[#F3F9F7] p-6">
      <h4 ref={heading} tabIndex={-1} className="flex items-center gap-2.5 font-bold text-[#094A25]">
        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#56B317]" aria-hidden="true" />
        Your inquiry was saved
      </h4>
      <button type="button" onClick={onReset} className="rounded-lg border border-[#DBE8E2] bg-white px-4 py-2.5 text-xs font-semibold text-[#0C2340] hover:bg-[#F3F9F7] focus-ring cursor-pointer">
        {resetLabel}
      </button>
    </div>
  );
}
