import { Treatment, Testimonial } from './types';

export const TREATMENTS: Treatment[] = [
  {
    id: 'anti-aging',
    title: 'Anti-Aging Solutions',
    description: 'Advanced non-surgical techniques focusing on fine lines, expression lines, and collagen reconstruction to restore healthy youthful bounce.',
    category: 'aesthetic-solutions',
    duration: '45-60 Mins',
    benefits: ['Stimulates Collagen Synthesis', 'Diminishes Fine Lines', 'Restores Youthful Volume', 'Tightens Sagging Contours'],
    iconName: 'Hourglass'
  },
  {
    id: 'pigmentation',
    title: 'Pigmentation Solutions',
    description: 'Targeted skin tone leveling systems addressing melasma, sun damage, and localized post-acne hyperpigmentation.',
    category: 'clinical-dermatology',
    duration: '30-45 Mins',
    benefits: ['Corrects Dark Spots', 'Inhibits Tyrosinase Activity', 'Uplifts Skin Radiance', 'Evens Skin Complexion'],
    iconName: 'Sparkles'
  },
  {
    id: 'deep-peelings',
    title: 'Deep Peelings',
    description: 'Medical-grade active exfoliation that accelerates cellular turnover to unveil a fresh, beautifully smooth, and blemishes-free dermal layer.',
    category: 'clinical-dermatology',
    duration: '45 Mins',
    benefits: ['Smooths Texture Irregularities', 'Unclogs Deep Pores', 'Reduces Blemish Marks', 'Enables Deep Elasticity'],
    iconName: 'Droplet'
  },
  {
    id: 'skin-tightening',
    title: 'Skin Tightening',
    description: 'High-frequency micro-targeted systems lifting and firming skin tissues on the face, neck, and jawline areas.',
    category: 'laser-therapies',
    duration: '60 Mins',
    benefits: ['Firms Loose Tissue', 'Reduces Jowl Appearance', 'Sharpens Jawline Profile', 'Non-Invasive Lift'],
    iconName: 'Scan'
  },
  {
    id: 'microdermabrasion',
    title: 'Microdermabrasion',
    description: 'Vacuumassisted highprecision clinical exfoliation removing layers of dead skin to reveal an illuminated skin surface.',
    category: 'medi-facials',
    duration: '30 Mins',
    benefits: ['Polishes Complexion', 'Refines Pore Appearance', 'Enhances Skincare Absorption', 'Instant Silk-Like Feel'],
    iconName: 'Wand2'
  },
  {
    id: 'facials',
    title: 'Luxury Medi-Facials',
    description: 'Medical-intelligence bespoke facial systems infused with custom antioxidants, hydration keys, and pure ozone oxygen streams.',
    category: 'medi-facials',
    duration: '60-70 Mins',
    benefits: ['Deep Dermal Hydration', 'Protective Antioxidant Cover', 'Unlocks Radiance Glow', 'Lymphatic Detoxification'],
    iconName: 'Flower'
  },
  {
    id: 'mesotherapy',
    title: 'Mesotherapy',
    description: 'Micro-infusion of essential skin vitamins, co-enzymes, and hyaluronic acid directly into target skin depths to repair and re-nourish.',
    category: 'clinical-dermatology',
    duration: '40 Mins',
    benefits: ['Deep Cellular Nourishment', 'Accelerates Dermal Glow', 'Aids Moisture Barrier', 'Triggers Natural Healing'],
    iconName: 'HeartPulse'
  },
  {
    id: 'laser-hair-removal',
    title: 'Laser Hair Removal',
    description: 'Premium triple-wavelength precise laser light targeting roots directly for a permanently smooth, hair-free aesthetic.',
    category: 'laser-therapies',
    duration: '15-45 Mins',
    benefits: ['90%+ Hair Reduction', 'Pain-Free Cooling Tech', 'Prevents Ingrown Airs', 'Safe for All Skin Types'],
    iconName: 'Sparkles'
  },
  {
    id: 'laser-skin-therapy',
    title: 'Laser Skin Therapy',
    description: 'State-of-the-art fractional photo-rejuvenation that stimulates micro-collagen response and targets redness, scars, and uneven vascularity.',
    category: 'laser-therapies',
    duration: '40 Mins',
    benefits: ['Repairs Acne Scarring', 'Reduces Redness & Pigment', 'Polishes Fine Creases', 'Boosts Natural Light Refraction'],
    iconName: 'Zap'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    name: 'Meenakshi Jain',
    rating: 5,
    text: 'Very professional, yet friendly doctor and staff.',
    treatment: 'Anti-Aging Solutions',
    date: '3 weeks ago'
  },
  {
    id: 'rev-2',
    name: 'Rahul Mishra',
    rating: 5,
    text: 'Very good place for every skin problem.',
    treatment: 'Laser Skin Therapy',
    date: '1 month ago'
  },
  {
    id: 'rev-3',
    name: 'Neha Saxena',
    rating: 5,
    text: 'Excellent experience and outstanding treatment.',
    treatment: 'Laser Hair Removal',
    date: '2 months ago'
  },
  {
    id: 'rev-4',
    name: 'Priya Chawla',
    rating: 5,
    text: 'Highly recommended for Aesthetic and skin treatments.',
    treatment: 'Luxury Medi-Facials',
    date: '3 months ago'
  },
  {
    id: 'rev-5',
    name: 'Dr. Amit Sharma',
    rating: 5,
    text: 'Professional team and modern facilities.',
    treatment: 'Deep Peelings',
    date: '3 months ago'
  },
  {
    id: 'rev-6',
    name: 'Sonal Verma',
    rating: 5,
    text: 'Great results and excellent patient care.',
    treatment: 'Pigmentation Solutions',
    date: '5 months ago'
  }
];

export const CLINIC_METRICS = {
  phone: '+91 82360 88404',
  email: 'appointments@drashaskinclinic.com',
  rating: '4.8',
  reviewsCount: '175+ Reviews',
  openHours: 'Until 8 PM',
  address: {
    complex: 'Guru Arcade Complex',
    street: 'Behind Axis Bank, Zone-1',
    area: 'Maharana Pratap Nagar',
    city: 'Bhopal',
    state: 'Madhya Pradesh',
    pincode: '462011',
    full: 'Guru Arcade Complex, Behind Axis Bank, Zone-1, Maharana Pratap Nagar, Bhopal, Madhya Pradesh'
  },
  gmapsUrl: 'https://maps.google.com/?q=Guru+Arcade+Complex+Behind+Axis+Bank+Zone-1+Maharana+Pratap+Nagar+Bhopal'
};
