import React, { useState, useEffect } from 'react';
import { CalendarSlot } from '../types';
import { getAvailability } from '../services/calendarService';
import { ChevronLeft, ChevronRight, Check, Loader2 } from 'lucide-react';

interface BookingCalendarProps {
  onBack: () => void;
}

const BookingCalendar: React.FC<BookingCalendarProps> = ({ onBack }) => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Date/Time, 2: Form, 3: Success
  const [isLoading, setIsLoading] = useState(false);
  const [slots, setSlots] = useState<CalendarSlot[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    project: '',
  });

  useEffect(() => {
    const fetchSlots = async () => {
      setIsLoading(true);
      // Reset selection when date changes
      setSelectedSlot(null);
      const availableSlots = await getAvailability(selectedDate);
      setSlots(availableSlots);
      setIsLoading(false);
    };

    fetchSlots();
  }, [selectedDate]);

  const handleNextDay = () => {
    const next = new Date(selectedDate);
    next.setDate(selectedDate.getDate() + 1);
    setSelectedDate(next);
  };

  const handlePrevDay = () => {
    const prev = new Date(selectedDate);
    const today = new Date();
    // Don't go before today
    if (prev.getDate() > today.getDate() || prev.getMonth() > today.getMonth()) {
        prev.setDate(selectedDate.getDate() - 1);
        setSelectedDate(prev);
    }
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
    // Here you would integrate with a backend to create the event
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 flex flex-col items-center animate-in fade-in slide-in-from-bottom-10 duration-500">
      <div className="w-full max-w-4xl">
        <button 
            onClick={onBack}
            className="mb-8 text-gray-500 hover:text-cyan-400 text-sm font-bold tracking-widest uppercase transition-colors flex items-center gap-2"
        >
            <ChevronLeft className="w-4 h-4" /> Back to Home
        </button>

        <div className="bg-[#050f16] border border-white/5 rounded-none p-0 overflow-hidden shadow-2xl shadow-black relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>

            <div className="grid grid-cols-1 md:grid-cols-3 min-h-[500px]">
                {/* Sidebar Info */}
                <div className="p-8 border-b md:border-b-0 md:border-r border-white/5 bg-[#020609]">
                    <h2 className="font-display font-bold text-3xl text-white mb-2">Discovery Call</h2>
                    <p className="text-gray-400 text-sm mb-6">30 Minute Meeting</p>
                    <p className="text-gray-500 text-sm leading-relaxed mb-8">
                        We'll discuss your project goals, technical requirements, and how Lockard Design Co. can accelerate your roadmap.
                    </p>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 text-sm text-gray-300">
                            <div className="w-8 h-8 rounded-full bg-cyan-900/20 flex items-center justify-center text-cyan-400">
                                <span className="font-bold">1</span>
                            </div>
                            <span>Choose a time</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-gray-300">
                            <div className="w-8 h-8 rounded-full bg-cyan-900/20 flex items-center justify-center text-cyan-400">
                                <span className="font-bold">2</span>
                            </div>
                            <span>Enter details</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-gray-300">
                            <div className="w-8 h-8 rounded-full bg-cyan-900/20 flex items-center justify-center text-cyan-400">
                                <span className="font-bold">3</span>
                            </div>
                            <span>Confirmation</span>
                        </div>
                    </div>
                </div>

                {/* Main Interaction Area */}
                <div className="col-span-2 p-8">
                    {step === 1 && (
                        <div className="h-full flex flex-col">
                             <div className="flex items-center justify-between mb-8">
                                <h3 className="text-xl font-medium text-white">
                                    {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                                </h3>
                                <div className="flex gap-2">
                                    <button onClick={handlePrevDay} className="p-2 hover:bg-white/5 rounded border border-white/10 transition-colors">
                                        <ChevronLeft className="w-4 h-4 text-gray-400" />
                                    </button>
                                    <button onClick={handleNextDay} className="p-2 hover:bg-white/5 rounded border border-white/10 transition-colors">
                                        <ChevronRight className="w-4 h-4 text-gray-400" />
                                    </button>
                                </div>
                            </div>

                            <div className="relative mb-8 overflow-hidden min-h-[200px]">
                                {isLoading ? (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <Loader2 className="w-8 h-8 text-cyan-500 animate-spin" />
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
                                        {slots.map((slot, idx) => (
                                            <button
                                                key={idx}
                                                disabled={!slot.available}
                                                onClick={() => setSelectedSlot(slot.time)}
                                                className={`py-3 px-4 text-sm font-medium border transition-all duration-200 ${
                                                    !slot.available 
                                                    ? 'border-transparent text-gray-700 cursor-not-allowed bg-white/5 opacity-50' 
                                                    : selectedSlot === slot.time
                                                        ? 'border-cyan-500 bg-cyan-900/20 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                                                        : 'border-white/10 text-gray-300 hover:border-cyan-500/50 hover:text-white hover:bg-white/5'
                                                }`}
                                            >
                                                {slot.time}
                                            </button>
                                        ))}
                                        {slots.length === 0 && (
                                            <div className="col-span-full text-center text-gray-500 py-8">
                                                No availability for this day.
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                            
                            <div className="mt-auto flex justify-end">
                                <button 
                                    disabled={!selectedSlot || isLoading}
                                    onClick={() => setStep(2)}
                                    className="px-8 py-3 bg-white text-black font-bold tracking-widest text-xs uppercase disabled:opacity-50 disabled:cursor-not-allowed hover:bg-cyan-50 transition-colors"
                                >
                                    Next Step
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                         <form onSubmit={handleSubmit} className="h-full flex flex-col max-w-md mx-auto justify-center">
                            <h3 className="text-xl font-medium text-white mb-6">Your Details</h3>
                            
                            <div className="space-y-4 mb-8">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Name</label>
                                    <input 
                                        required
                                        type="text" 
                                        value={formData.name}
                                        onChange={e => setFormData({...formData, name: e.target.value})}
                                        className="w-full bg-[#020609] border border-white/10 p-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Email</label>
                                    <input 
                                        required
                                        type="email" 
                                        value={formData.email}
                                        onChange={e => setFormData({...formData, email: e.target.value})}
                                        className="w-full bg-[#020609] border border-white/10 p-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                                        placeholder="john@company.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Project Brief</label>
                                    <textarea 
                                        rows={3}
                                        value={formData.project}
                                        onChange={e => setFormData({...formData, project: e.target.value})}
                                        className="w-full bg-[#020609] border border-white/10 p-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                                        placeholder="Briefly describe what you're looking to build..."
                                    />
                                </div>
                            </div>

                            <div className="flex justify-between items-center">
                                <button 
                                    type="button"
                                    onClick={() => setStep(1)}
                                    className="text-gray-500 hover:text-white text-xs font-bold uppercase tracking-widest"
                                >
                                    Back
                                </button>
                                <button 
                                    type="submit"
                                    className="px-8 py-3 bg-cyan-500 text-black font-bold tracking-widest text-xs uppercase hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all"
                                >
                                    Confirm Booking
                                </button>
                            </div>
                         </form>
                    )}

                    {step === 3 && (
                        <div className="h-full flex flex-col items-center justify-center text-center">
                            <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center mb-6 text-cyan-400">
                                <Check className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-display font-bold text-white mb-2">Booking Confirmed</h3>
                            <p className="text-gray-400 max-w-md mx-auto mb-8">
                                A calendar invitation has been sent to <span className="text-cyan-400">{formData.email}</span>. We look forward to meeting you on {selectedDate.toLocaleDateString()} at {selectedSlot}.
                            </p>
                            <button 
                                onClick={onBack}
                                className="px-8 py-3 border border-white/10 text-white font-bold tracking-widest text-xs uppercase hover:bg-white/5 transition-colors"
                            >
                                Return Home
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default BookingCalendar;