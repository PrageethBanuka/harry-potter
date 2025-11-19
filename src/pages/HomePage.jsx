import React, { useEffect, useState } from 'react';
import Navbar from '../components/navbar.jsx';
import ParticleBackground from '../components/ParticleBackground.jsx';
import Hero from '../components/Hero.jsx';
import SortingStatsBanner from '../components/SortingStatsBanner.jsx';
import Features from '../components/Features.jsx';
import SortingCTA from '../components/SortingCTA.jsx';
import Footer from '../components/Footer.jsx';

export default function HomePage() {
	const [house, setHouse] = useState(null);
	useEffect(() => {
		const t = setTimeout(() => document.documentElement.classList.add('page-ready'), 120);
		return () => clearTimeout(t);
	}, []);
	return (
		<div className="min-h-screen bg-linear-to-b from-[#05060a] via-[#071428] to-[#08121a] text-parchment overflow-hidden font-medieval">
			<ParticleBackground />
			<Navbar house={house} />
			<main className="container mx-auto px-6 lg:px-12 pt-24 pb-20">
				
				<Hero house={house} onChooseHouse={(h) => setHouse(h)} />
				<section className="mt-12"><Features /></section>
				<section className="mt-16"><SortingCTA /></section>
				<section><SortingStatsBanner /></section>
			</main>
			<Footer />
		</div>
	);
}