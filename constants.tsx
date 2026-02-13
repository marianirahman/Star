
import React from 'react';
import { Plane, Sofa, Map, Users, Zap, Shield } from 'lucide-react';

export const THEMES = [
  { id: 'zenith', name: 'Zenith Gold', color: 'bg-amber-500', description: 'Champagne accents and premium teak wood.' },
  { id: 'obsidian', name: 'Obsidian Noir', color: 'bg-slate-900', description: 'Matte black finishes and carbon fiber.' },
  { id: 'ethereal', name: 'Ethereal Cloud', color: 'bg-blue-100', description: 'Soft whites, glass floors, and ambient light.' },
  { id: 'heritage', name: 'Royal Heritage', color: 'bg-red-900', description: 'Deep mahogany and emerald velvet.' },
];

export const AMENITIES = [
  { id: 'spa', name: 'Onboard Spa & Sauna', icon: <Sofa className="w-4 h-4" /> },
  { id: 'cinema', name: 'Private 4K Cinema', icon: <Zap className="w-4 h-4" /> },
  { id: 'bar', name: 'Sky-High Cocktail Lounge', icon: <Zap className="w-4 h-4" /> },
  { id: 'suite', name: 'Master Suite with Bath', icon: <Shield className="w-4 h-4" /> },
  { id: 'office', name: 'Global Command Center', icon: <Map className="w-4 h-4" /> },
  { id: 'dining', name: 'Michelin Dining Room', icon: <Users className="w-4 h-4" /> },
];

export const MODELS = [
  { name: 'Sky-Cruiser 9000', range: 7500, capacity: 12 },
  { name: 'Aether-One X', range: 8200, capacity: 19 },
  { name: 'Falcon-Regency', range: 6000, capacity: 8 },
  { name: 'Stellar-Liner', range: 9000, capacity: 25 },
];
