import React from 'react';

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
}

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface FeatureItem {
  id: number;
  text: string;
}

export interface NavItem {
  label: string;
  href: string;
}