import React from "react";
import PropTypes from "prop-types";
import HousePreview from "./HousePreview.jsx";
import StarBorder from "./StarBorder.jsx";
import { Link } from "react-router-dom";

export default function Hero({ onChooseHouse }) {
  return (
    <section className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center pb-20">
      <div className="space-y-6">
        <h1 className="text-4xl lg:text-6xl  leading-tight text-white drop-shadow-lg">
          Begin your wizard journey
        </h1>
        <p className="max-w-xl text-gray-300">
          Create your profile, be sorted into a house, pick a wand, and cast
          real-time spells with our AR experience — built for exhibitions and
          live play.
        </p>
        <div className="flex flex-wrap gap-4 mt-4">
          <StarBorder as={Link} to="/sorting" color="yellow" textColor="orange">Begin Sorting</StarBorder>
          <StarBorder as={Link} to="/spells">Explore Spells</StarBorder>
        </div>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <HousePreview
            iconSrc="/images/Houses/100/icons8-hogwarts-legacy-gryffindor-100.svg"
            color="#7F0909"
            onChoose={() => onChooseHouse("gryffindor")}
            alt="Gryffindor"
          />
          <HousePreview
            iconSrc="/images/Houses/100/icons8-hogwarts-legacy-slytherin-100.svg"
            color="#1A472A"
            onChoose={() => onChooseHouse("slytherin")}
            alt="Slytherin"
          />
          <HousePreview
            iconSrc="/images/Houses/100/icons8-hogwarts-legacy-ravenclaw-100.svg"
            color="#0E1A40"
            onChoose={() => onChooseHouse("ravenclaw")}
            alt="Ravenclaw"
          />
          <HousePreview
            iconSrc="/images/Houses/100/icons8-hogwarts-legacy-hufflepuff-100.svg"
            color="#EEE117"
            onChoose={() => onChooseHouse("hufflepuff")}
            alt="Hufflepuff"
          />
        </div>
        <div className="mt-6 text-sm text-gray-400">
          Tip: use the sorting ceremony to get a themed UI and house perks
          during the exhibition.
        </div>
      </div>
      <div className="relative">
        <div className="w-full h-80 lg:h-[420px] rounded-2xl bg-linear-to-br from-[#071428] to-[#0c1626] border border-white/5 p-6 flex items-center justify-center">
          <div className="text-gray-400 text-center">
            <div className="mb-3 text-sm uppercase text-gray-500">
              Live AR Demo
            </div>
            <div className="text-2xl font-semibold text-white">
              Wand View (3D)
            </div>
            <div className="mt-2 text-sm">
              (Replace this placeholder with your Three.js viewer)
            </div>
          </div>
        </div>
        <div className="absolute -bottom-6 left-6 bg-linear-to-r from-black/40 to-transparent backdrop-blur-md rounded-xl p-4 border border-white/5 shadow-lg">
          <div className="text-xs text-gray-300">Now playing</div>
          <div className="text-sm font-medium text-white">
            Exhibition: Spellcasting Workshop
          </div>
        </div>
      </div>
      {/* Decorative bottom border image */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-1">
        <img
          src="/images/horizons_bridge.png"
          alt=""
          className="w-full h-16 sm:h-20 md:h-24 object-cover object-bottom opacity-100 select-none"
          draggable="false"
          
        />
      </div>
    </section>
  );
}

Hero.propTypes = {
  onChooseHouse: PropTypes.func.isRequired,
};
