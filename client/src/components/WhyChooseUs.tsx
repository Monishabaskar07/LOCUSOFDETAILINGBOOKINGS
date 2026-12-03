import React from 'react';
import { Award, Clock, Sparkles, CheckCircle2, ShieldCheck, HeartHandshake } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const points = [
    {
      title: 'Professional Car Care',
      desc: 'Certified detailing specialists with years of precision automotive experience.',
      icon: Award,
    },
    {
      title: 'Attention To Detail',
      desc: 'Meticulous cleaning down to every stitch, badge, vent, and micro-crevice.',
      icon: Sparkles,
    },
    {
      title: 'Premium-Quality Products',
      desc: 'Industry-leading pH-balanced formulas, ceramic infusions, and microfiber textiles.',
      icon: ShieldCheck,
    },
    {
      title: 'Reliable Appointment Scheduling',
      desc: 'Choose an available appointment time any day of the week. Mondays offer afternoon slots only.',
      icon: Clock,
    },
    {
      title: 'Convenient Booking Experience',
      desc: 'Reserve your date and bay in seconds. Zero online prepayments—pay directly at our studio.',
      icon: HeartHandshake,
    },
  ];

  return (
    <section id="why-us" className="py-24 bg-black relative border-t border-neutral-900 overflow-hidden">
      {/* Background Lighting Accents */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-red-950/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading & Value Points */}
          <div className="lg:col-span-7">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-electric block font-bold">
              THE LOCUS ADVANTAGE
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black uppercase tracking-tight text-white mt-2">
              WHY CHOOSE LOCUS OF DETAILING?
            </h2>
            <p className="text-sm text-gray-400 mt-3 font-light max-w-xl">
              We treat car care as an art form and give every vehicle focused attention through scheduled appointments.
            </p>

            <div className="mt-8 space-y-4">
              {points.map((pt, i) => {
                const Icon = pt.icon;
                return (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-neutral-950 border border-neutral-850 hover:border-neutral-700 transition-colors flex items-start gap-4"
                  >
                    <div className="p-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-electric flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-display font-bold text-white uppercase tracking-wide">
                        {pt.title}
                      </h4>
                      <p className="text-xs text-gray-400 font-light mt-0.5 leading-relaxed">
                        {pt.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Studio Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-neutral-950 border border-neutral-800 p-8 shadow-2xl overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-electric/10 blur-3xl rounded-full pointer-events-none" />

              <div className="relative z-10 text-center">
                <div className="inline-block px-3 py-1 rounded-full bg-electric/10 border border-electric/30 text-electric text-[10px] font-mono uppercase tracking-widest mb-4">
                  FLEXIBLE SCHEDULING
                </div>

                <div className="text-5xl font-display font-black text-white tracking-tighter">
                  6 <span className="text-lg font-light text-gray-400">TIME SLOTS</span>
                </div>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-neutral-500">
                  3 afternoon slots on Mondays
                </p>

                <p className="text-xs text-gray-400 mt-4 leading-relaxed font-light">
                  Select a preferred appointment time from the live availability calendar.
                </p>

                <div className="mt-6 pt-6 border-t border-neutral-850 space-y-3 text-left text-xs">
                  <div className="flex items-center gap-2 text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Dedicated indoor clean-room detailing bay</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Deionized spot-free water filtration</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>WhatsApp / SMS updates directly to owner</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>No waiting lines &bull; Guaranteed on-time service</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
