'use client';
export default function ErrorPage({reset}:{error:Error;reset:()=>void}){return <section role="alert"><h1>Profile unavailable</h1><p>No account details are displayed.</p><button className="zs-button" onClick={reset}>Try again</button></section>;}
