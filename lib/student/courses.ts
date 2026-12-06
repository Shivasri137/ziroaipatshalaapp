import {tracks,type TrackId,type Difficulty} from './paths';
export type Course={id:string;track:TrackId;trackName:string;title:string;description:string;objective:string;difficulty:Difficulty;minAge:number;maxAge:number;prerequisites:readonly string[];sequence:number};
export const courses:readonly Course[]=tracks.flatMap(t=>t.units.map((u,i)=>({id:t.id+'-'+u.id,track:t.id,trackName:t.name,title:u.title,description:t.description,objective:u.objective,difficulty:u.difficulty,minAge:t.minAge,maxAge:t.maxAge,sequence:i+1,prerequisites:i?[t.id+'-'+t.units[i-1].id]:[]})));
export function getCourse(id:string){return courses.find(c=>c.id===id);}
export function searchCourses(query:string,track:TrackId|'all'='all',difficulty:Difficulty|'all'='all'){
 const q=query.trim().toLowerCase();
 return courses.filter(c=>(track==='all'||c.track===track)&&(difficulty==='all'||c.difficulty===difficulty)&&[c.title,c.objective,c.trackName].some(v=>v.toLowerCase().includes(q)));
}
