import type { ReactNode } from 'react';
export function StudentCard({children}:{children:ReactNode}) {
  return <section className="zs-card">{children}</section>;
}
export function StudentBadge({children}:{children:ReactNode}) {
  return <span className="zs-badge">{children}</span>;
}
export function StudentButton({children,disabled=false,onClick}:{children:ReactNode;disabled?:boolean;onClick?:()=>void}) {
  return <button type="button" className="zs-button" disabled={disabled} onClick={onClick}>{children}</button>;
}
export function StudentProgress({value,label}:{value:number;label:string}) {
  const safe=Number.isFinite(value)?Math.max(0,Math.min(100,value)):0;
  return <div className="zs-progress"><label>{label} <span>{Math.round(safe)}%</span><progress max={100} value={safe}/></label></div>;
}
