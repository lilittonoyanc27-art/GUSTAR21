import React from 'react';
import { motion } from 'framer-motion';
import { 
  Heart, 
  Info, 
  CheckCircle2, 
  Star, 
  Sparkles, 
  BookOpen, 
  User,
  ArrowRight,
  Smile
} from 'lucide-react';

export default function GustarTheory() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans p-4 md:p-8 overflow-x-hidden relative">
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-blue-500/5 to-transparent" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-block p-6 bg-blue-600 rounded-[2.5rem] shadow-xl border-4 border-yellow-400 mb-8">
            <Heart className="w-16 h-16 text-white fill-current animate-pulse" />
          </div>
          <h1 className="text-7xl font-black uppercase tracking-tighter text-blue-600 italic mb-2">
            El Verbo <span className="text-cyan-500">GUSTAR</span>
          </h1>
          <p className="text-2xl text-zinc-400 font-bold italic">
            Դուր գալ (To like) — Մանրամասն Տեսություն
          </p>
        </motion.header>

        {/* The Big Secret Section */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-blue-600 rounded-[4rem] p-12 text-white shadow-2xl border-4 border-yellow-400 mb-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Sparkles className="w-48 h-48" />
          </div>
          
          <h2 className="text-4xl font-black uppercase mb-6 flex items-center gap-4">
            <Star className="w-10 h-10 text-yellow-400 fill-current" />
            ԿԱՐԵՎՈՐ ԳԱՂՏՆԻՔ
          </h2>
          <p className="text-2xl leading-relaxed font-medium italic">
            Իսպաներենում մենք չենք ասում "Ես սիրում եմ խնձոր": Մենք ասում ենք՝ <b>"Խնձորը ինձ դուր է գալիս"</b>:
          </p>
          <div className="mt-8 p-6 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20">
            <p className="text-xl font-bold">
              Այսինքն՝ ոչ թե ԵՍ եմ գործողություն անում, այլ ԱՌԱՐԿԱՆ է ինձ հաճույք պատճառում:
            </p>
          </div>
        </motion.section>

        {/* Conjugation Logic */}
        <motion.section 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
        >
          <div className="bg-zinc-50 rounded-[3rem] p-10 border-4 border-zinc-100 shadow-inner">
            <h3 className="text-3xl font-black text-blue-600 mb-6 flex items-center gap-3">
              <CheckCircle2 className="w-8 h-8" /> 1. GUSTA
            </h3>
            <p className="text-lg text-zinc-600 mb-6 leading-relaxed">
              Օգտագործում ենք, երբ դուր է գալիս <b>մեկ առարկա</b> կամ <b>գործողություն</b> (բայ):
            </p>
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-2xl border-2 border-blue-100">
                <p className="text-2xl font-black text-zinc-800">Me gusta <span className="text-blue-600">la pizza</span>.</p>
                <p className="text-sm font-bold text-zinc-400 italic">Ինձ դուր է գալիս պիցցան:</p>
              </div>
              <div className="bg-white p-4 rounded-2xl border-2 border-blue-100">
                <p className="text-2xl font-black text-zinc-800">Me gusta <span className="text-blue-600">cantar</span>.</p>
                <p className="text-sm font-bold text-zinc-400 italic">Ինձ դուր է գալիս երգել:</p>
              </div>
            </div>
          </div>

          <div className="bg-zinc-50 rounded-[3rem] p-10 border-4 border-zinc-100 shadow-inner">
            <h3 className="text-3xl font-black text-cyan-500 mb-6 flex items-center gap-3">
              <CheckCircle2 className="w-8 h-8" /> 2. GUSTAN
            </h3>
            <p className="text-lg text-zinc-600 mb-6 leading-relaxed">
              Օգտագործում ենք, երբ դուր են գալիս <b>շատ առարկաներ</b> (հոգնակի թիվ):
            </p>
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-2xl border-2 border-cyan-100">
                <p className="text-2xl font-black text-zinc-800">Me gustan <span className="text-cyan-500">los libros</span>.</p>
                <p className="text-sm font-bold text-zinc-400 italic">Ինձ դուր են գալիս գրքերը:</p>
              </div>
              <div className="bg-white p-4 rounded-2xl border-2 border-cyan-100">
                <p className="text-2xl font-black text-zinc-800">Me gustan <span className="text-cyan-500">las flores</span>.</p>
                <p className="text-sm font-bold text-zinc-400 italic">Ինձ դուր են գալիս ծաղիկները:</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Pronouns Table */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-yellow-400 rounded-2xl flex items-center justify-center shadow-lg">
              <User className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl font-black uppercase tracking-tight text-zinc-800">
              Ո՞ՒՄ Է ԴՈՒՐ ԳԱԼԻՍ:
            </h2>
          </div>

          <div className="bg-white border-4 border-zinc-100 rounded-[3.5rem] overflow-hidden shadow-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-50 border-b-4 border-zinc-100">
                  <th className="p-8 text-xl font-black text-blue-600 uppercase tracking-widest">Դերանուն</th>
                  <th className="p-8 text-xl font-black text-cyan-500 uppercase tracking-widest">Իսպաներեն</th>
                  <th className="p-8 text-xl font-black text-zinc-400 uppercase tracking-widest">Հայերեն</th>
                </tr>
              </thead>
              <tbody className="text-2xl font-bold italic">
                <tr className="border-b border-zinc-50 hover:bg-blue-50/30 transition-colors">
                  <td className="p-8 text-zinc-400 text-lg uppercase font-black">Ես</td>
                  <td className="p-8 text-zinc-800">Me</td>
                  <td className="p-8 text-zinc-400">Ինձ</td>
                </tr>
                <tr className="border-b border-zinc-50 hover:bg-blue-50/30 transition-colors">
                  <td className="p-8 text-zinc-400 text-lg uppercase font-black">Դու</td>
                  <td className="p-8 text-zinc-800">Te</td>
                  <td className="p-8 text-zinc-400">Քեզ</td>
                </tr>
                <tr className="border-b border-zinc-50 hover:bg-blue-50/30 transition-colors">
                  <td className="p-8 text-zinc-400 text-lg uppercase font-black">Նա</td>
                  <td className="p-8 text-zinc-800">Le</td>
                  <td className="p-8 text-zinc-400">Նրան</td>
                </tr>
                <tr className="border-b border-zinc-50 hover:bg-blue-50/30 transition-colors">
                  <td className="p-8 text-zinc-400 text-lg uppercase font-black">Մենք</td>
                  <td className="p-8 text-zinc-800">Nos</td>
                  <td className="p-8 text-zinc-400">Մեզ</td>
                </tr>
                <tr className="border-b border-zinc-50 hover:bg-blue-50/30 transition-colors">
                  <td className="p-8 text-zinc-400 text-lg uppercase font-black">Դուք</td>
                  <td className="p-8 text-zinc-800">Os</td>
                  <td className="p-8 text-zinc-400">Ձեզ</td>
                </tr>
                <tr className="hover:bg-blue-50/30 transition-colors">
                  <td className="p-8 text-zinc-400 text-lg uppercase font-black">Նրանք</td>
                  <td className="p-8 text-zinc-800">Les</td>
                  <td className="p-8 text-zinc-400">Նրանց</td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.section>

        {/* Emphasis Section */}
        <motion.section 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-cyan-500 rounded-[4rem] p-12 text-white shadow-xl border-4 border-white mb-12"
        >
          <div className="flex items-center gap-6 mb-6">
            <Smile className="w-16 h-16 text-yellow-300" />
            <h3 className="text-4xl font-black uppercase">Շեշտադրում (A mí, A ti...)</h3>
          </div>
          <p className="text-xl font-medium opacity-90 italic mb-8">
            Երբեմն մենք ավելացնում ենք հատուկ բառեր՝ ցույց տալու համար, թե ՀԱՏԿԱՊԵՍ ում մասին է խոսքը:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white/20 p-6 rounded-3xl border border-white/30">
              <p className="text-2xl font-black">A mí me gusta...</p>
              <p className="text-sm opacity-70 mt-1">Հենց ԻՆՁ է դուր գալիս...</p>
            </div>
            <div className="bg-white/20 p-6 rounded-3xl border border-white/30">
              <p className="text-2xl font-black">A ti te gusta...</p>
              <p className="text-sm opacity-70 mt-1">Հենց ՔԵԶ է դուր գալիս...</p>
            </div>
            <div className="bg-white/20 p-6 rounded-3xl border border-white/30">
              <p className="text-2xl font-black">A él le gusta...</p>
              <p className="text-sm opacity-70 mt-1">Հենց ՆՐԱՆ է դուր գալիս...</p>
            </div>
            <div className="bg-white/20 p-6 rounded-3xl border border-white/30">
              <p className="text-2xl font-black">A nosotros nos gusta...</p>
              <p className="text-sm opacity-70 mt-1">Հենց ՄԵԶ է դուր գալիս...</p>
            </div>
          </div>
        </motion.section>

        {/* Summary Box */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-zinc-900 rounded-[4rem] p-12 text-white text-center shadow-2xl border-4 border-blue-600"
        >
          <BookOpen className="w-16 h-16 mx-auto mb-6 text-yellow-400" />
          <h3 className="text-4xl font-black uppercase mb-4 tracking-tighter">Հիշի՛ր Կանոնը</h3>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-3xl font-black italic">
            <div className="text-blue-400">ME / TE / LE...</div>
            <div className="text-yellow-400">+</div>
            <div className="text-cyan-400">GUSTA / GUSTAN</div>
            <div className="text-yellow-400">+</div>
            <div className="text-white">ԱՌԱՐԿԱ</div>
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="mt-20 text-center pb-12">
          <div className="inline-flex items-center gap-3 bg-zinc-100 px-8 py-3 rounded-full border border-zinc-200">
            <span className="text-xs font-black uppercase tracking-[0.3em] text-zinc-400">
              Gramática Española: GUSTAR v1.0
            </span>
          </div>
        </footer>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap');
        body { 
          font-family: 'Inter', sans-serif; 
          background: #ffffff;
        }
      `}} />
    </div>
  );
}
