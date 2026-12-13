import Link from 'next/link';
import { RobotWelcome } from '../components/robot-welcome';

const tracks = [
 {name:'Explorer',age:'7–10',description:'Discover AI in everyday life, smart devices and creative storytelling.'},
 {name:'Creator',age:'11–14',description:'Explore generative AI, prompts, data and practical projects.'},
 {name:'Innovator',age:'15–18',description:'Build with Python, machine learning, AI APIs and automation.'}
];
export default function Home() {
 return <main className="mx-auto max-w-7xl px-5 py-6 sm:px-10">
 <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE4DF] pb-5"><a href="/" className="text-xl font-black text-[#153D32]">ZIRO <span className="text-sm font-medium">AI PATASHALA</span></a><nav aria-label="Main navigation" className="flex gap-5 text-sm font-semibold"><a href="#paths">Learning paths</a><a href="#missions">Mission Lab</a><a href="#portals">Portals</a></nav></header>
 <section className="my-8 rounded-3xl bg-[#153D32] px-7 py-16 text-white sm:px-14 sm:py-24"><p className="mb-5 text-sm font-bold tracking-widest text-[#E8B86D]">LEARN • BUILD • LAUNCH</p><h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">The next generation of AI creators starts here.</h1><p className="my-7 max-w-xl text-lg text-[#E5EEE8]">Discover artificial intelligence, build practical projects and learn to use technology responsibly.</p><a href="#paths" className="inline-block rounded-xl bg-white px-6 py-3 font-bold text-[#153D32]">Explore learning paths</a> <Link href="/login" className="ml-2 inline-block rounded-xl px-4 py-3 font-bold text-[#F6CF79] underline underline-offset-4">Sign in to the student preview</Link><RobotWelcome /></section>
 <section id="paths" className="py-8"><h2 className="mb-2 text-3xl font-bold">Find your learning path</h2><p className="mb-6">Age-appropriate learning, from discovery to building applications.</p><div className="grid gap-4 md:grid-cols-3">{tracks.map(t=><article key={t.name} className="rounded-2xl border border-[#DCE4DF] bg-white p-7"><p className="mb-4 text-sm font-semibold text-[#153D32]">AGES {t.age}</p><h3 className="text-2xl font-bold">ZIRO {t.name}</h3><p className="mt-3 leading-relaxed">{t.description}</p></article>)}</div></section>
 <section id="missions" className="my-8 rounded-2xl bg-[#E5EEE8] p-8"><h2 className="text-3xl font-bold">ZIRO Mission Lab</h2><p className="mt-3">Turn concepts into hands-on activities: create a story, improve prompts or explore how image recognition works.</p><p className="mt-4 text-sm">Try a fictional mission in the student preview. You’ll need a development test account.</p></section>
 <section id="portals" className="py-8"><h2 className="mb-5 text-3xl font-bold">One platform, four experiences</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{['Student','Parent','School','Admin'].map(role=><article key={role} className="rounded-xl border border-[#DCE4DF] bg-white p-5"><h3 className="font-bold">{role} portal</h3><p className="mt-2 text-sm">Coming in development</p></article>)}</div></section>
 <footer className="mt-8 border-t border-[#DCE4DF] py-6 text-sm">ZIRO AI PATASHALA · Development preview · Use fictional test accounts only.</footer>
 </main>;
}