import React, { useState, useEffect } from 'react';
import { SliderInput } from './SliderInput';
import { Timer, Zap, BatteryFull, BatteryMedium, Car, X, Search } from 'lucide-react';

const CAR_MODELS = [
  { id: 'dolphin', name: 'BYD Dolphin', image: 'https://i.postimg.cc/3RSzzDkJ/dolphin-header-update.png', maxDC: 60 },
  { id: 'dolphin_mini', name: 'BYD Dolphin Mini', image: 'https://i.postimg.cc/nVdHtCyG/comprar-byd-dolphin-mini-beb3609ee2.png', maxDC: 40 },
  { id: 'ora_03', name: 'GWM Ora 03', image: 'https://i.postimg.cc/0jmRmyNP/GWM-ORA-03.png', maxDC: 64 },
  { id: 'seal', name: 'BYD Seal', image: 'https://i.postimg.cc/Bn3Lj8vv/tech-specs.png', maxDC: 150 },
  { id: 'yuan_plus', name: 'BYD Yuan Plus', image: 'https://i.postimg.cc/RV6qs7WN/comprar-byd-yuan-plus-5a152a1029.png', maxDC: 80 },
  { id: 'ex30', name: 'Volvo EX30', image: 'https://i.postimg.cc/KjXcCVkJ/volvo-ex30.png', maxDC: 153 },
  { id: 'ejs1', name: 'JAC E-JS1', image: 'https://i.postimg.cc/TPFTWS9x/1652366662-abacate.png', maxDC: 35 },
  { id: 'xc40', name: 'Volvo XC40', image: 'https://i.postimg.cc/gkD0SGdm/2024-volvo-xc40-plus-model-trim-53a8026a71f0-600x300.png', maxDC: 150 },
  { id: 'c40', name: 'Volvo C40', image: 'https://i.postimg.cc/yNSsHKqJ/c40.png', maxDC: 150 },
  { id: 'ix1', name: 'BMW iX1', image: 'https://i.postimg.cc/FKh7F1Zr/testdive.png', maxDC: 130 },
  { id: 'tan', name: 'BYD Tan EV', image: 'https://i.postimg.cc/ZYg5dWw0/comprar-tan-ev-5cc068e7fd.png', maxDC: 170 },
  { id: 'ix3', name: 'BMW iX3', image: 'https://i.postimg.cc/FFkcBdnF/comprar-m-sport-50bbf7864aix3.png', maxDC: 150 },
  { id: 'megane', name: 'Renault Megane', image: 'https://i.postimg.cc/633V3M09/8tg5g-Hbs-Ec-Fu-Zd-Pkvu-Tn9rh1.png', maxDC: 130 },
  { id: 'mustang', name: 'Ford Mustang Mach-E', image: 'https://i.postimg.cc/05C63YdV/50430-st1280-089.png', maxDC: 150 },
  { id: 'cooper', name: 'Mini Cooper S E', image: 'https://i.postimg.cc/vZT654n0/MINI-COOPER-SE-2P-ELETRICO-34859317323019482.png', maxDC: 50 },
  { id: 'q8', name: 'Audi Q8 e-tron', image: 'https://i.postimg.cc/kX45pk5t/8tg5g-Hbs-Ec-Fu-Zd-Pkvu-Tn9rh1.png', maxDC: 170 },
  { id: 'taycan', name: 'Porsche Taycan', image: 'https://i.postimg.cc/kX45pk5t/8tg5g-Hbs-Ec-Fu-Zd-Pkvu-Tn9rh1.png', maxDC: 270 },
  { id: 'yuan_pro', name: 'BYD Yuan Pro', image: 'https://i.postimg.cc/GtNnNgM8/header-yuanpro-(1).png', maxDC: 60 },
  { id: 'e2008', name: 'Peugeot e-2008', image: 'https://i.postimg.cc/Nfr3F4J6/featured-image-of-new-peugeot-2008-suv-e2008-hampshire.png', maxDC: 100 },
];

export const ChargingTimeCalculator: React.FC = () => {
  const [batterySize, setBatterySize] = useState<number>(60);
  const [currentLevel, setCurrentLevel] = useState<number>(20);
  const [targetLevel, setTargetLevel] = useState<number>(80);
  const [chargerPower, setChargerPower] = useState<number>(150);
  const [maxDCPower, setMaxDCPower] = useState<number>(80);
  const [currentCar, setCurrentCar] = useState(CAR_MODELS[0]);
  const [isSelectorOpen, setIsSelectorOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [timeResult, setTimeResult] = useState<{hours: number, minutes: number}>({ hours: 0, minutes: 0 });
  const [effectivePower, setEffectivePower] = useState<number>(0);

  useEffect(() => {
    const calculatedEffectivePower = Math.min(chargerPower, maxDCPower);
    setEffectivePower(calculatedEffectivePower);

    let safeTarget = targetLevel;
    if (currentLevel >= targetLevel) {
       safeTarget = currentLevel;
       setTimeResult({ hours: 0, minutes: 0 });
    } else {
        const percentageNeeded = (targetLevel - currentLevel) / 100;
        const energyNeeded = batterySize * percentageNeeded;
        const timeInHours = (energyNeeded / calculatedEffectivePower) * 1.1; 
        const totalMinutes = Math.round(timeInHours * 60);
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;
        setTimeResult({ hours, minutes });
    }
  }, [batterySize, currentLevel, targetLevel, chargerPower, maxDCPower]);

  const handlePreset = (target: number) => {
    if (target <= currentLevel) setCurrentLevel(Math.max(0, target - 20));
    setTargetLevel(target);
  };

  const handleSelectCar = (car: typeof CAR_MODELS[0]) => {
      setCurrentCar(car);
      setMaxDCPower(car.maxDC);
      setIsSelectorOpen(false);
  };

  const filteredCars = CAR_MODELS.filter(car => 
    car.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isCharging = timeResult.hours > 0 || timeResult.minutes > 0;

  // Manual calculation for Max DC progress bar
  const maxDCPercentage = ((maxDCPower - 20) / (350 - 20)) * 100;

  return (
    <div className="h-full flex flex-col p-8 xl:p-10 relative">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-2xl text-primary shadow-sm">
                <Timer size={28} strokeWidth={1.5} />
            </div>
            <div>
                <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Carregamento</h2>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Tempo Estimado</p>
            </div>
        </div>
      </div>

      <div className="flex-grow grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Visualizer Section - Using Premium Glass Class */}
        <div className="lg:col-span-7 glass-panel flex flex-col items-center justify-center p-0 relative overflow-hidden min-h-[400px] group shadow-sm">
             
             {/* Dynamic Pulse Background when charging */}
             <div className={`absolute inset-0 bg-primary/5 transition-opacity duration-1000 ${isCharging ? 'animate-pulse' : 'opacity-0'}`}></div>

             {/* Result Badge (Floating) */}
             <div className="absolute top-6 right-6 z-20 bg-white border border-slate-200 px-6 py-4 rounded-2xl text-center shadow-lg transition-transform hover:scale-105">
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest block mb-1">Tempo Total</span>
                <div className="text-3xl font-bold text-slate-800 leading-none tracking-tight">
                    {timeResult.hours}h {timeResult.minutes}m
                </div>
            </div>

            {/* Change Car Button (Floating) */}
            <div className="absolute top-6 left-6 z-20">
                <button 
                    onClick={() => setIsSelectorOpen(true)}
                    className="flex items-center gap-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wide transition-all shadow-sm group/btn"
                >
                    <Car size={16} className="text-primary transition-colors"/>
                    <span>Escolher Carro</span>
                </button>
            </div>

            {/* Visualizer Content */}
            <div className="relative z-10 w-full mt-12 flex flex-col sm:flex-row items-center justify-between px-4 sm:px-8 max-w-[700px] gap-8 sm:gap-0">
                
                {/* Charger */}
                <div className="relative z-20 w-28 flex-shrink-0 flex flex-col items-center order-1">
                    <img 
                        src="https://i.postimg.cc/JznXp575/image-removebg-preview-(31)-(2).png" 
                        alt="Charger" 
                        className="w-full h-auto object-contain drop-shadow-xl transform -scale-x-100 opacity-90" 
                    />
                    <div className={`mt-4 w-4 h-4 rounded-full ring-4 ring-slate-100 ${isCharging ? 'bg-primary shadow-[0_0_15px_rgba(244,160,9,0.5)] animate-ping' : 'bg-slate-300'}`}></div>
                </div>

                {/* Animation Beam */}
                <div className="flex-grow h-24 w-full sm:w-auto relative flex items-center justify-center order-2 sm:-mx-6 rotate-90 sm:rotate-0 pointer-events-none">
                     <svg className="w-full h-full absolute inset-0 overflow-visible" preserveAspectRatio="none">
                         <defs>
                            <linearGradient id="beamGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#F4A009" stopOpacity="0.0" />
                                <stop offset="50%" stopColor="#F4A009" stopOpacity="0.8" />
                                <stop offset="100%" stopColor="#F4A009" stopOpacity="0.0" />
                            </linearGradient>
                         </defs>
                         <path 
                            d="M 0 40 Q 50 85, 100 45" 
                            vectorEffect="non-scaling-stroke"
                            fill="none" 
                            stroke="rgba(0,0,0,0.05)" 
                            strokeWidth="4" 
                            strokeLinecap="round"
                         />
                         {isCharging && (
                             <>
                                 <path 
                                    d="M 0 40 Q 50 85, 100 45" 
                                    vectorEffect="non-scaling-stroke"
                                    fill="none" 
                                    stroke="url(#beamGradient)" 
                                    strokeWidth="4" 
                                    strokeLinecap="round"
                                    strokeDasharray="20 40"
                                    className="animate-energy-flow"
                                 />
                                 <circle r="5" fill="#fff" filter="drop-shadow(0 0 8px #F4A009)">
                                     <animateMotion dur="1s" repeatCount="indefinite" path="M 0 40 Q 50 85, 100 45" calcMode="spline" keySplines="0.4 0 0.2 1" />
                                 </circle>
                             </>
                         )}
                     </svg>
                </div>
                
                {/* Car - LARGE */}
                <div className="relative z-10 w-64 md:w-80 flex-shrink-0 flex flex-col items-center order-3 mt-4 sm:mt-0">
                    <div className="absolute -top-10 text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-white px-4 py-1.5 rounded-full border border-slate-200 shadow-sm">
                        {currentCar.name}
                    </div>

                    <img 
                        src={currentCar.image} 
                        alt={currentCar.name} 
                        className="w-full h-auto object-contain drop-shadow-2xl relative z-10 transition-all duration-700 ease-out"
                    />

                    {/* Battery Bar - Light Style */}
                    <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 z-30 w-[110%] px-4">
                        <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-lg">
                            <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 mb-3 font-bold tracking-wider">
                                <span className="flex items-center gap-1.5"><BatteryMedium size={14} /> {currentLevel}%</span>
                                <div className="flex items-center gap-1.5 text-primary bg-primary/10 px-2 py-1 rounded-md">
                                    <Zap size={12} className={isCharging ? "animate-bounce" : "opacity-50"}/>
                                    <span>{effectivePower} kW</span>
                                </div>
                                <span className="flex items-center gap-1.5 text-slate-800">{targetLevel}% <BatteryFull size={14} /></span>
                            </div>
                            <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden relative shadow-inner">
                                <div 
                                    className="absolute top-0 left-0 h-full bg-primary z-10 transition-all duration-700 ease-out" 
                                    style={{ width: `${currentLevel}%` }}
                                ></div>
                                <div 
                                    className="absolute top-0 left-0 h-full bg-primary/30 z-0 transition-all duration-500 ease-out"
                                    style={{ width: `${targetLevel}%` }}
                                >
                                    {targetLevel > currentLevel && (
                                        <div 
                                            className="absolute inset-0 bg-charging-stripes animate-flow-stripes w-full h-full opacity-50"
                                            style={{ left: `${(currentLevel / targetLevel) * 100}%` }}
                                        ></div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Controls */}
        <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="glass-panel p-6 space-y-8">
                <SliderInput
                    label="Potência do Carregador"
                    value={chargerPower}
                    min={3}
                    max={350}
                    unit="kW"
                    onChange={setChargerPower}
                />

                {/* MAX DC with Manual Styling to Match SliderInput */}
                <div className="mb-5 group">
                    <div className="flex justify-between items-center mb-3">
                        <div className="flex items-center gap-2">
                            <label className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">Max DC Carro</label>
                        </div>
                        <span className="text-primary font-bold text-lg bg-primary/10 px-4 py-1 rounded-lg border border-primary/20 shadow-sm w-28 text-center">{maxDCPower} kW</span>
                    </div>
                    
                    <div className="relative h-6 flex items-center">
                        <div className="absolute w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                             <div 
                                className="h-full bg-primary transition-all duration-100 ease-out" 
                                style={{ width: `${maxDCPercentage}%` }} 
                             />
                        </div>
                        <input
                            type="range"
                            min={20}
                            max={350}
                            value={maxDCPower}
                            onChange={(e) => setMaxDCPower(parseFloat(e.target.value))}
                            className="relative z-10 w-full opacity-100"
                            style={{ opacity: 1 }}
                        />
                    </div>
                </div>

                <SliderInput label="Capacidade Bateria" value={batterySize} min={20} max={120} unit="kWh" onChange={setBatterySize} />
                <SliderInput label="Nível Atual (%)" value={currentLevel} min={0} max={95} unit="%" onChange={(v) => { setCurrentLevel(v); if(v >= targetLevel) setTargetLevel(Math.min(v + 5, 100)); }} />

                 <div className="relative">
                    <SliderInput label="Meta de Carga (%)" value={targetLevel} min={5} max={100} unit="%" onChange={(v) => { setTargetLevel(v); if(v <= currentLevel) setCurrentLevel(Math.max(v - 5, 0)); }} />
                    
                    <div className="absolute top-0 right-24 flex gap-2">
                        <button 
                            onClick={() => handlePreset(80)}
                            className={`px-3 py-1 rounded-md text-[10px] font-bold border transition-all ${targetLevel === 80 ? 'bg-primary/20 border-primary/50 text-primary shadow-sm' : 'bg-white/50 backdrop-blur-sm border-slate-200/50 text-slate-500 hover:bg-white/80'}`}
                        >
                            80%
                        </button>
                        <button 
                            onClick={() => handlePreset(100)}
                            className={`px-3 py-1 rounded-md text-[10px] font-bold border transition-all ${targetLevel === 100 ? 'bg-primary/20 border-primary/50 text-primary shadow-sm' : 'bg-white/50 backdrop-blur-sm border-slate-200/50 text-slate-500 hover:bg-white/80'}`}
                        >
                            100%
                        </button>
                    </div>
                 </div>
            </div>
        </div>

        {/* --- PREMIUM LIGHT MODAL --- */}
        {isSelectorOpen && (
            <div className="absolute inset-0 z-50 bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
                <div className="glass-panel w-full max-w-2xl rounded-[32px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-300">
                    {/* Header */}
                    <div className="p-6 border-b border-slate-200/50 flex justify-between items-center bg-white/40">
                        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-3 tracking-tight">
                            Escolha seu Veículo
                        </h3>
                        <button onClick={() => setIsSelectorOpen(false)} className="p-2.5 bg-white/50 hover:bg-white/80 rounded-full text-slate-500 hover:text-slate-800 transition-colors border border-slate-200/50 shadow-sm">
                            <X size={20} />
                        </button>
                    </div>
                    
                    <div className="p-6 border-b border-slate-200/50 bg-white/20">
                        <div className="relative group">
                            <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
                            <input 
                                type="text" 
                                placeholder="Buscar modelo..." 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-white/50 backdrop-blur-sm border border-slate-200/50 rounded-2xl py-4 pl-12 pr-4 text-base text-slate-800 focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all placeholder-slate-400"
                            />
                        </div>
                    </div>

                    <div className="flex-grow overflow-y-auto p-6 custom-scrollbar space-y-3 bg-white/10">
                        {filteredCars.map((car) => (
                            <button
                                key={car.id}
                                onClick={() => handleSelectCar(car)}
                                className={`w-full flex items-center gap-5 p-4 rounded-2xl border transition-all duration-300 text-left group
                                    ${currentCar.id === car.id 
                                        ? 'bg-primary/10 border-primary/50 shadow-md backdrop-blur-md' 
                                        : 'bg-white/40 backdrop-blur-sm border-slate-200/50 hover:border-primary/30 hover:bg-white/60 hover:shadow-sm'
                                    }`}
                            >
                                <div className={`w-24 h-16 flex-shrink-0 flex items-center justify-center rounded-xl p-2 transition-all duration-300 ${currentCar.id === car.id ? 'bg-white shadow-sm' : 'bg-slate-50'}`}>
                                    <img src={car.image} alt={car.name} className={`w-full h-full object-contain ${currentCar.id === car.id ? 'drop-shadow-md scale-110' : 'opacity-80 grayscale group-hover:grayscale-0 group-hover:opacity-100'} transition-all`} />
                                </div>
                                <div className="flex-grow min-w-0">
                                    <h4 className={`text-lg font-bold truncate transition-colors ${currentCar.id === car.id ? 'text-slate-900' : 'text-slate-600 group-hover:text-slate-900'}`}>
                                        {car.name}
                                    </h4>
                                    <div className="flex items-center gap-2 mt-1.5">
                                        <span className="text-[10px] uppercase font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">Max DC</span>
                                        <span className={`text-sm font-mono font-medium ${currentCar.id === car.id ? 'text-primary' : 'text-slate-500'}`}>{car.maxDC} kW</span>
                                    </div>
                                </div>
                                {currentCar.id === car.id && <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_#F4A009] animate-pulse mr-2"></div>}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};