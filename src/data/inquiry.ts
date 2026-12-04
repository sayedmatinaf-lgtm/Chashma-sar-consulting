export const INQUIRY_PATH = '/api/inquiries';

export const inquiryLimits = {
  name: 200,
  email: 254,
  organization: 300,
  service: 300,
  message: 5000,
} as const;

export type InquiryDraft = Record<keyof typeof inquiryLimits, string>;
export type InquirySubmission = InquiryDraft & { submissionId: string };

export const inquiryEmailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
