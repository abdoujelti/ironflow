
import React from 'react';
import { Workout } from '../types';

interface WorkoutCardProps {
  workout: Workout;
}

const WorkoutCard: React.FC<WorkoutCardProps> = ({ workout }) => {
  return (
    <div className="group glass rounded-2xl overflow-hidden hover:border-red-600/50 transition-all duration-300 flex flex-col h-full">
      <div className="relative h-48 overflow-hidden">
        <img src={workout.image} alt={workout.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
          {workout.level}
        </div>
        <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md text-white text-xs px-2 py-1 rounded">
          {workout.duration}
        </div>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <span className="text-red-500 text-xs font-bold uppercase tracking-widest mb-2">{workout.category}</span>
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-red-500 transition-colors">{workout.title}</h3>
        <p className="text-zinc-400 text-sm line-clamp-3 mb-4 flex-1">{workout.description}</p>
        <button className="w-full py-3 bg-zinc-800 text-white text-sm font-bold rounded-lg group-hover:bg-red-600 transition-all">
          Voir le programme
        </button>
      </div>
    </div>
  );
};

export default WorkoutCard;
