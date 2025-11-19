import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import ParticleBackground from '../components/ParticleBackground.jsx';
import { renderHouseIcon } from '../components/getHouseIconComponent.jsx';

// Simple question set placeholder (avoid copying proprietary content)
const QUESTIONS = [
  { id: 1, text: 'You find a mysterious key on the ground. What do you do?', options: ['Study it carefully', 'Try it on nearby doors', 'Pocket it for later', 'Hand it to a teacher'] },
  { id: 2, text: 'Which quality do you value most?', options: ['Courage', 'Ambition', 'Wisdom', 'Loyalty'] },
  { id: 3, text: 'A friend is being picked on. Your response?', options: ['Stand up for them', 'Devise a clever counter', 'Rally others to help', 'Comfort them quietly'] },
];

const HOUSE_MAP = {
  gryffindor: { label: 'Gryffindor', color: '#7F0909' },
  slytherin: { label: 'Slytherin', color: '#1A472A' },
  ravenclaw: { label: 'Ravenclaw', color: '#0E1A40' },
  hufflepuff: { label: 'Hufflepuff', color: '#EEE117' },
};

function computeHouse(allAnswers) {
  const tally = { gryffindor: 0, slytherin: 0, ravenclaw: 0, hufflepuff: 0 };
  for (const [, idx] of Object.entries(allAnswers)) {
    if (idx === 0) tally.gryffindor++; else if (idx === 1) tally.slytherin++; else if (idx === 2) tally.ravenclaw++; else tally.hufflepuff++;
  }
  return Object.entries(tally).sort((a,b)=>b[1]-a[1])[0][0];
}

export default function SortingCeremony() {
  const [step, setStep] = useState(0); // 0 intro, 1..N questions, N+1 reveal
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const totalSteps = QUESTIONS.length + 1;

  function start() { setStep(1); }
  function answer(qId, optionIdx) {
    const updated = { ...answers, [qId]: optionIdx };
    setAnswers(updated);
    const next = step + 1;
    setStep(next);
    if (next === QUESTIONS.length + 1) {
      setResult(computeHouse(updated));
    }
  }


  function reset() { setStep(0); setAnswers({}); setResult(null); }

  return (
    <div className="min-h-screen bg-linear-to-b from-[#05060a] via-[#071428] to-[#08121a] text-parchment font-medieval">
      <ParticleBackground />
      <Navbar />
      <main className="container mx-auto px-6 lg:px-12 pt-28 pb-24">
        {step === 0 && (
          <Intro onStart={start} />
        )}
        {step > 0 && step <= QUESTIONS.length && (
          <Question
            data={QUESTIONS[step-1]}
            index={step}
            total={QUESTIONS.length}
            onAnswer={answer}
            answers={answers}
          />
        )}
        {step === totalSteps && result && (
          <Reveal houseKey={result} onRestart={reset} />
        )}
      </main>
      <Footer />
    </div>
  );
}

function Intro({ onStart }) {
  return (
    <section className="max-w-3xl mx-auto text-center space-y-6">
      <h1 className="text-5xl font-bold text-white drop-shadow">Sorting Ceremony</h1>
      <p className="text-gray-300 leading-relaxed">Prepare to be sorted. Answer a few reflective questions and the enchanted hat will reveal the house that resonates most with your traits. This is an original approximation for demonstration.</p>
      <button onClick={onStart} className="px-8 py-4 rounded-full bg-indigo-500 hover:bg-indigo-400 text-white font-semibold tracking-wide shadow-lg shadow-indigo-700/30 transition">Begin Ceremony</button>
    </section>
  );
}

function Question({ data, index, total, onAnswer }) {
  return (
    <section className="max-w-2xl mx-auto space-y-8">
      <div className="flex items-center justify-between text-xs tracking-wide text-gray-400">
        <span>Question {index} / {total}</span>
        <div className="h-1 flex-1 mx-4 bg-black/30 rounded overflow-hidden">
          <div className="h-full bg-indigo-500" style={{ width: `${(index-1)/total*100}%` }} />
        </div>
        <span className="text-indigo-300">Progress</span>
      </div>
      <h2 className="text-2xl font-semibold text-white">{data.text}</h2>
      <ul className="grid gap-4">
        {data.options.map((opt,i)=>(
          <li key={data.id + '-' + i}>
            <button
              onClick={()=>onAnswer(data.id,i)}
              className="w-full text-left px-5 py-4 rounded-lg bg-linear-to-r from-[#101b2e] to-[#0d1626] hover:from-indigo-600/30 hover:to-indigo-700/30 border border-white/5 hover:border-indigo-400/40 transition group"
            >
              <span className="block font-medium text-parchment group-hover:text-white">{opt}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Reveal({ houseKey, onRestart }) {
  const info = HOUSE_MAP[houseKey];
  return (
    <section className="max-w-3xl mx-auto text-center space-y-8">
      <div className="mx-auto w-28 h-28 flex items-center justify-center rounded-full ring-4 ring-offset-4 ring-offset-[#08121a]" style={{ backgroundColor: info.color+ '22', boxShadow:`0 0 25px -4px ${info.color}aa` }}>
        {renderHouseIcon(houseKey,{ size:64, color: info.color })}
      </div>
      <h2 className="text-4xl font-bold" style={{ color: info.color }}>{info.label}!</h2>
      <p className="text-gray-300 max-w-xl mx-auto">This provisional result is based on simplified logic. In a production version, answers would be weighed with a richer profile and server-side ceremony logic.</p>
      <div className="flex justify-center gap-4">
        <button onClick={onRestart} className="px-6 py-3 rounded-lg bg-[#101b2e] hover:bg-[#182840] border border-white/10 text-white">Retry</button>
        <a href="/" className="px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white">Return Home</a>
      </div>
    </section>
  );
}

Intro.propTypes = { onStart: PropTypes.func.isRequired };
Question.propTypes = {
  data: PropTypes.shape({
    id: PropTypes.number.isRequired,
    text: PropTypes.string.isRequired,
    options: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
  onAnswer: PropTypes.func.isRequired,
};
Reveal.propTypes = {
  houseKey: PropTypes.oneOf(Object.keys(HOUSE_MAP)).isRequired,
  onRestart: PropTypes.func.isRequired,
};