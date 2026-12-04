import { useLayoutEffect, useRef, useState } from 'react';
import { Mail } from 'lucide-react';
import type { InquiryDraft } from '../data/inquiry';

interface InquiryEmailActionsProps {
  recipient: string;
  draft: InquiryDraft;
  instructionsId: string;
  resetLabel: string;
  onEdit: () => void;
  onReset: () => void;
}

export function InquiryEmailActions({
  recipient, draft, instructionsId, resetLabel, onEdit, onReset,
}: InquiryEmailActionsProps) {
  const subject = `[Chashma-Sar Inquiry] ${draft.service} — ${draft.name}`;
  const body = [
    `Name: ${draft.name}`,
    `Email: ${draft.email}`,
    ...(draft.organization ? [`Organization: ${draft.organization}`] : []),
    `Inquiry Topic: ${draft.service}`,
    '',
    'Project Scope / Message:',
    draft.message,
  ].join('\n');
  const copyText = `To: ${recipient}\nSubject: ${subject}\n\n${body}`;
  const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const emailLink = useRef<HTMLAnchorElement>(null);
  const copyField = useRef<HTMLTextAreaElement>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'manual'>('idle');

  useLayoutEffect(() => {
    emailLink.current?.focus();
  }, []);

  useLayoutEffect(() => {
    if (copyStatus === 'manual') {
      copyField.current?.focus();
      copyField.current?.select();
    }
  }, [copyStatus]);

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('manual');
      copyField.current?.focus();
      copyField.current?.select();
    }
  };

  const secondaryClass = 'px-4 py-2.5 rounded-lg border border-[#DBE8E2] bg-white hover:bg-[#F3F9F7] text-xs font-semibold text-[#0C2340] transition-colors focus-ring cursor-pointer';

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <a
          ref={emailLink}
          href={mailto}
          aria-describedby={instructionsId}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#56B317] hover:bg-[#489912] text-white text-sm font-semibold transition-colors focus-ring"
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
          <span>Open Email to {recipient}</span>
        </a>
        <button type="button" onClick={copyDraft} className={secondaryClass}>Copy Draft</button>
        <button type="button" onClick={onEdit} className={secondaryClass}>Edit Draft</button>
        <button type="button" onClick={onReset} className={secondaryClass}>{resetLabel}</button>
      </div>
      {copyStatus === 'copied' && <p role="status" className="text-sm">Draft copied.</p>}
      {copyStatus === 'manual' && (
        <label data-motion-enter className="block text-sm">
          Copy this draft manually.
          <textarea
            ref={copyField}
            readOnly
            rows={5}
            value={copyText}
            className="mt-2 block w-full rounded-lg border border-[#DBE8E2] bg-white p-3 focus-ring"
          />
        </label>
      )}
    </>
  );
}
