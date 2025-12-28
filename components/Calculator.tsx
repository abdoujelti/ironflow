
import React, { useState } from 'react';

const Calculator: React.FC = () => {
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(175);
  const [age, setAge] = useState(25);
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [activity, setActivity] = useState(1.55);

  const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
  
  // Harris-Benedict formula for BMR
  const bmr = gender === 'male' 
    ? (88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age))
    : (447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age));
  
  const tdee = Math.round(bmr * activity);

  return (
    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
      <div className="glass rounded-3xl p-8 border border-zinc-800">
        <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-2">
          <span className="text-red-600">01.</span> Paramètres
        </h2>
        <div className="space-y-6">
          <div className="flex gap-4">
            <button 
              onClick={() => setGender('male')}
              className={`flex-1 py-3 rounded-xl font-bold transition-all border ${gender === 'male' ? 'bg-red-600 border-red-500 text-white' : 'bg-zinc-800 border-zinc-700 text-zinc-400'}`}
            >Homme</button>
            <button 
              onClick={() => setGender('female')}
              className={`flex-1 py-3 rounded-xl font-bold transition-all border ${gender === 'female' ? 'bg-red-600 border-red-500 text-white' : 'bg-zinc-800 border-zinc-700 text-zinc-400'}`}
            >Femme</button>
          </div>
          
          <div>
            <label className="block text-sm text-zinc-400 mb-2 uppercase tracking-widest font-bold">Poids: {weight} kg</label>
            <input type="range" min="40" max="150" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="w-full accent-red-600" />
          </div>
          
          <div>
            <label className="block text-sm text-zinc-400 mb-2 uppercase tracking-widest font-bold">Taille: {height} cm</label>
            <input type="range" min="140" max="220" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="w-full accent-red-600" />
          </div>

          <div>
            <label className="block text-sm text-zinc-400 mb-2 uppercase tracking-widest font-bold">Âge: {age} ans</label>
            <input type="range" min="15" max="80" value={age} onChange={(e) => setAge(Number(e.target.value))} className="w-full accent-red-600" />
          </div>

          <div>
            <label className="block text-sm text-zinc-400 mb-2 uppercase tracking-widest font-bold">Activité Physique</label>
            <select 
              value={activity} 
              onChange={(e) => setActivity(Number(e.target.value))}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none"
            >
              <option value={1.2}>Sédentaire (Bureau)</option>
              <option value={1.375}>Léger (1-2 fois/semaine)</option>
              <option value={1.55}>Modéré (3-5 fois/semaine)</option>
              <option value={1.725}>Intense (6-7 fois/semaine)</option>
              <option value={1.9}>Élite (2 fois par jour)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="glass rounded-3xl p-8 border border-zinc-800 flex-1">
          <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-2">
            <span className="text-red-600">02.</span> Ton IMC
          </h2>
          <div className="flex flex-col items-center justify-center h-full">
            <div className="text-6xl font-black text-red-600 mb-2">{bmi}</div>
            <div className="text-zinc-400 uppercase tracking-widest font-bold">Indice de Masse Corporelle</div>
            <p className="text-sm text-zinc-500 mt-4 text-center">
              {Number(bmi) < 18.5 ? "Insuffisance pondérale" : Number(bmi) < 25 ? "Corpulence normale" : Number(bmi) < 30 ? "Surpoids" : "Obésité"}
            </p>
          </div>
        </div>

        <div className="glass rounded-3xl p-8 border border-zinc-800 flex-1">
          <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-2">
            <span className="text-red-600">03.</span> Calories (TDEE)
          </h2>
          <div className="flex flex-col items-center justify-center h-full">
            <div className="text-6xl font-black text-red-600 mb-2">{tdee}</div>
            <div className="text-zinc-400 uppercase tracking-widest font-bold">kcal / jour</div>
            <p className="text-sm text-zinc-500 mt-4 text-center">
              C'est le nombre de calories que tu brûles chaque jour pour maintenir ton poids actuel.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
