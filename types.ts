import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  content: string;
}

export interface Benefit {
  title: string;
  description: string;
  icon: React.ElementType;
}

export interface LeadForm {
  name: string;
  email: string;
  phone: string;
}