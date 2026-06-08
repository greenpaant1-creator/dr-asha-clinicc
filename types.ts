export interface Treatment {
  id: string;
  title: string;
  description: string;
  category: 'clinical-dermatology' | 'laser-therapies' | 'aesthetic-solutions' | 'medi-facials';
  duration: string;
  benefits: string[];
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  treatment: string;
  date: string;
  avatarBlurHash?: string;
}

export interface BookingForm {
  name: string;
  phone: string;
  email: string;
  treatment: string;
  preferredDate: string;
  message: string;
}

export interface StatItem {
  id: string;
  value: string;
  numericTarget: number;
  suffix: string;
  label: string;
  description: string;
}
