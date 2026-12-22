export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName: 'users' | 'wind' | 'shield' | 'bed' | 'sparkles' | 'calendar';
}

export const whyChooseItems: WhyChooseItem[] = [
  {
    id: 'therapists',
    title: 'Professional Therapists',
    description:
      'Attentive, trained practitioners who listen to your comfort preferences and tailor pressure thoughtfully.',
    iconName: 'users',
  },
  {
    id: 'atmosphere',
    title: 'Relaxing Atmosphere',
    description:
      'Warm ivory interiors, gentle acoustics, and calming botanical scents designed for immediate stillness.',
    iconName: 'wind',
  },
  {
    id: 'hygiene',
    title: 'Hygienic Environment',
    description:
      'Freshly laundered linens, sanitized treatment surfaces, and meticulous housekeeping before every guest.',
    iconName: 'shield',
  },
  {
    id: 'rooms',
    title: 'Comfortable Treatment Rooms',
    description:
      'Private, softly lit suites—including spacious couple rooms—maintained for quiet personal comfort.',
    iconName: 'bed',
  },
  {
    id: 'personalized',
    title: 'Personalized Wellness Experience',
    description:
      'Brief pre-session consultations allow aroma, focus areas, and intensity to match your day.',
    iconName: 'sparkles',
  },
  {
    id: 'booking',
    title: 'Convenient Appointment Booking',
    description:
      'Simple enquiry form, direct WhatsApp coordination, and call options for smooth scheduling in Ambala.',
    iconName: 'calendar',
  },
];
