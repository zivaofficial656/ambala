export interface SampleTestimonial {
  id: string;
  label: string;
  context: string;
  quote: string;
  isSample: true;
}

/**
 * IMPORTANT: These entries are clearly labelled placeholder / sample content
 * included solely to demonstrate the layout. Do NOT represent these as verified
 * customer reviews. Replace with genuine guest feedback before publishing live.
 */
export const sampleTestimonials: SampleTestimonial[] = [
  {
    id: 'sample-1',
    label: 'Sample Guest Impression 01',
    context: 'Full Body Relaxation · Ambala',
    quote:
      'Placeholder text illustrating how a genuine guest reflection on ambience, cleanliness, and unhurried care will appear once published.',
    isSample: true,
  },
  {
    id: 'sample-2',
    label: 'Sample Guest Impression 02',
    context: 'Couple Spa Session · Illustrative Copy',
    quote:
      'Placeholder quote reserved for real feedback describing the calm atmosphere of a private couple suite and attentive therapist hospitality.',
    isSample: true,
  },
  {
    id: 'sample-3',
    label: 'Sample Guest Impression 03',
    context: 'Deep Tissue & Aromatherapy · Sample',
    quote:
      'Placeholder review card awaiting authentic customer words about booking ease, comfort of the treatment room, and post-session calm.',
    isSample: true,
  },
];
