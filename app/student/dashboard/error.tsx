'use client';
export default function ErrorView({reset}:{error:Error;reset:()=>void}){return <section className="zs-card" role="alert"><h1>Dashboard unavailable</h1><p>We could not load your learning overview. Please try again.</p><button type="button" className="zs-button" onClick={reset}>Try again</button></section>;}
