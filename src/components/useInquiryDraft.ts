import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { INQUIRY_PATH, inquiryEmailPattern, inquiryLimits } from '../data/inquiry';
import type { InquiryDraft } from '../data/inquiry';

type InquiryField = keyof InquiryDraft;
type FieldErrors = Partial<Record<InquiryField, string>>;

export function useInquiryDraft(
  defaultTopic: string,
  proposalRequest: { topic: string; nonce: number } | null,
  proposalFocusDelay: number,
) {
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formOrg, setFormOrg] = useState('');
  const [formService, setFormService] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [preparedDraft, setPreparedDraft] = useState<InquiryDraft | null>(null);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const orgInputRef = useRef<HTMLInputElement>(null);
  const serviceInputRef = useRef<HTMLSelectElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);
  const focusFormRef = useRef(false);
  const invalidFieldRef = useRef<InquiryField | null>(null);
  const savingRef = useRef(false);
  const submissionIds = useRef(new Map<string, string>());

  useEffect(() => {
    if (!proposalRequest) return;
    setFormService(proposalRequest.topic);
    setPreparedDraft(null);
    setFieldErrors({});
    setSaved(false);
    setSubmissionError('');
    const timer = window.setTimeout(() => nameInputRef.current?.focus(), proposalFocusDelay);
    return () => window.clearTimeout(timer);
  }, [proposalRequest?.nonce, proposalRequest?.topic, proposalFocusDelay]);

  useLayoutEffect(() => {
    if (!preparedDraft && !saved && focusFormRef.current) {
      focusFormRef.current = false;
      nameInputRef.current?.focus();
    }
  }, [preparedDraft, saved]);

  useLayoutEffect(() => {
    const field = invalidFieldRef.current;
    invalidFieldRef.current = null;
    if (field === 'name') nameInputRef.current?.focus();
    if (field === 'email') emailInputRef.current?.focus();
    if (field === 'organization') orgInputRef.current?.focus();
    if (field === 'service') serviceInputRef.current?.focus();
    if (field === 'message') messageInputRef.current?.focus();
  }, [fieldErrors]);

  const clearFieldError = (field: InquiryField) => {
    if (fieldErrors[field]) {
      setFieldErrors((previous) => ({ ...previous, [field]: undefined }));
    }
  };

  const returnToForm = (reset: boolean) => {
    if (reset) {
      setFormName('');
      setFormEmail('');
      setFormOrg('');
      setFormService('');
      setFormMessage('');
    }
    setFieldErrors({});
    focusFormRef.current = true;
    setPreparedDraft(null);
    setSaved(false);
    if (reset) setSubmissionError('');
  };

  const validate = () => {
    const draft = {
      name: formName.trim(),
      email: formEmail.trim(),
      organization: formOrg.trim(),
      service: formService || defaultTopic,
      message: formMessage.trim(),
    };
    const errors: FieldErrors = {};
    if (!draft.name) errors.name = 'Please enter your full name.';
    if (!inquiryEmailPattern.test(draft.email)) {
      errors.email = 'Please enter a valid work email address.';
    }
    if (!draft.message) {
      errors.message = 'Please include a brief summary of your project scope or inquiry.';
    }
    const fields = Object.keys(inquiryLimits) as InquiryField[];
    for (const field of fields) {
      if (draft[field].length > inquiryLimits[field]) {
        errors[field] = `Please use ${inquiryLimits[field]} characters or fewer.`;
      }
    }
    invalidFieldRef.current = fields.find((field) => errors[field]) ?? null;
    setFieldErrors(errors);
    return invalidFieldRef.current ? null : draft;
  };

  const prepareEmail = () => {
    if (savingRef.current) return;
    const draft = validate();
    if (draft) setPreparedDraft(draft);
  };

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (savingRef.current) return;
    setSubmissionError('');
    const draft = validate();
    if (!draft) return;
    savingRef.current = true;
    setSaving(true);
    try {
      const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify(draft)));
      const key = 'inquiry:' + Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
      let submissionId = submissionIds.current.get(key);
      try {
        submissionId ??= sessionStorage.getItem(key) ?? undefined;
      } catch {
        // In-memory retry still works where browser storage is disabled.
      }
      submissionId ??= crypto.randomUUID();
      submissionIds.current.set(key, submissionId);
      try {
        sessionStorage.setItem(key, submissionId);
      } catch {
        // No form contents are stored in browser storage.
      }
      const response = await fetch(INQUIRY_PATH, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ submissionId, ...draft }),
        signal: AbortSignal.timeout(30000),
      });
      if (!response.ok || (await response.json()).status !== 'saved') throw new Error('Save not confirmed');
      submissionIds.current.delete(key);
      try {
        sessionStorage.removeItem(key);
      } catch {
        // Confirmation came from the server regardless of browser storage.
      }
      setSaved(true);
    } catch {
      setSubmissionError('We couldn’t confirm that your inquiry was saved. Your entries are still here. Try again or use Prepare Email.');
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  };

  return {
    formName, setFormName, formEmail, setFormEmail, formOrg, setFormOrg,
    formService, setFormService, formMessage, setFormMessage,
    fieldErrors, clearFieldError, preparedDraft, handleFormSubmit, prepareEmail, returnToForm,
    saved, saving, submissionError,
    nameInputRef, emailInputRef, orgInputRef, serviceInputRef, messageInputRef,
  };
}
