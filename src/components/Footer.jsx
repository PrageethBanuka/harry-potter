import React from 'react';

function Footer() {
	return (
		<footer className="mt-20 py-8 border-t border-white/6 bg-linear-to-t from-transparent to-black/20 font-medieval">
			<div className="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
				<div className="text-sm text-gray-400">Wizarding Spellcaster — Exhibition build • Free to use for non-commercial events</div>
				<div className="flex items-center gap-4 text-gray-300">
					<a href="/assets" className="text-sm">Assets</a>
					<a href="/privacy" className="text-sm">Privacy</a>
					<a href="/credits" className="text-sm">Credits</a>
				</div>
			</div>
		</footer>
	);
}

export default Footer;
