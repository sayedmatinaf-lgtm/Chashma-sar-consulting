import { useLayoutEffect, useRef } from 'react';
import { X, CheckCircle2, MapPin, Layers } from 'lucide-react';
import { ProjectItem, ServiceItem, SiteContent } from '../data/content';

export type ModalState =
  | { type: 'service'; service: ServiceItem; openingCard: HTMLButtonElement }
  | { type: 'project'; project: ProjectItem; openingCard: HTMLButtonElement }
  | null;

interface DetailModalProps {
  modal: ModalState;
  content: SiteContent;
  onClose: () => void;
  onRequestProposal: (subject: string) => void;
}

export function DetailModal({
  modal,
  content,
  onClose,
  onRequestProposal,
}: DetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!modal || !dialog) return;
    const { openingCard } = modal;
    dialog.showModal();

    return () => {
      dialog.close();
      if (openingCard.isConnected) {
        openingCard.focus({ preventScroll: true });
      }
    };
  }, [modal]);

  if (!modal) return null;

  const title =
    modal.type === 'service' ? modal.service.title : modal.project.title;

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 m-0 h-full w-full max-h-none max-w-none items-center justify-center bg-transparent p-4 open:flex backdrop:bg-[#0C2340]/45"
      aria-labelledby="modal-heading"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Tab') return;
        const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('button');
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey ? event.target === first : event.target === last) {
          event.preventDefault();
          (event.shiftKey ? last : first)?.focus();
        }
      }}
    >
      <div
        data-motion-enter
        className="max-h-full w-full max-w-xl overflow-y-auto bg-white rounded-2xl border border-[#DBE8E2] shadow-xl p-6 sm:p-8 text-start"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E8F1ED]">
          <h3
            id="modal-heading"
            className="text-xl font-bold text-[#0C2340] leading-snug"
          >
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={content.modal.close}
            className="shrink-0 w-9 h-9 rounded-lg border border-[#DBE8E2] flex items-center justify-center text-[#435768] hover:text-[#0C2340] hover:bg-[#F3F9F7] transition-colors focus-ring cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {modal.type === 'service' ? (
          <div className="mt-5 space-y-5">
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#435768]">
              {modal.service.summary}
            </p>
            <div>
              <h4 className="text-xs font-semibold text-[#0095D9] mb-3">
                {content.modal.deliverablesTitle}
              </h4>
              <ul className="space-y-2.5">
                {modal.service.deliverables.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-[#1E3448]"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#56B317] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#435768]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#0095D9]" aria-hidden="true" />
                <span>
                  {content.modal.projectRegionLabel}:{' '}
                  <strong className="text-[#0C2340]">
                    {modal.project.region}
                  </strong>
                </span>
              </span>
              <span aria-hidden="true" className="text-[#B8CCC3]">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#56B317]" aria-hidden="true" />
                <span>
                  {content.modal.projectFocusLabel}:{' '}
                  <strong className="text-[#0C2340]">
                    {modal.project.focus}
                  </strong>
                </span>
              </span>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-[#0095D9] mb-2">
                {content.modal.projectScopeTitle}
              </h4>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#435768]">
                {modal.project.scope}
              </p>
            </div>
          </div>
        )}

        <div className="mt-7 pt-4 border-t border-[#E8F1ED] flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-[#DBE8E2] text-xs font-semibold text-[#435768] hover:text-[#0C2340] hover:bg-[#F3F9F7] transition-colors focus-ring cursor-pointer"
          >
            {content.modal.close}
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestProposal(title);
            }}
            className="px-5 py-2 rounded-lg bg-[#56B317] hover:bg-[#489912] text-white text-xs font-semibold transition-colors focus-ring cursor-pointer"
          >
            {content.modal.requestProposalFor}
          </button>
        </div>
      </div>
    </dialog>
  );
}
