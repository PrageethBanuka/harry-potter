import React from 'react';
import MagicBento from './MagicBento';

export default function Features() {
  const features = [
    { title: 'Live AR Spellcasting', desc: 'Cast spells with a physical wand. Our AR engine recognizes gestures and plays animated effects on-screen.' },
    { title: 'Sorting Ceremony', desc: 'A short quiz assigns players to houses and grants house bonuses during the event.' },
    { title: 'Custom Wands', desc: 'Pick from handcrafted wands with different stats and visual effects.' },
    { title: 'Leaderboards & Achievements', desc: 'Track house points and player achievements live on the big screen.' },
  ];
  return <MagicBento items={features} hideHeaders cardMinHeight="220px" />;
}
