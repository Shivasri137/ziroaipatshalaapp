export type StudentProfile={displayName:string;track:'explorer'|'creator'|'innovator'};
export type StudentProfileState={status:'unavailable'}|{status:'unauthenticated'}|{status:'forbidden'}|{status:'ready';profile:StudentProfile};
export function projectStudentProfile(value:unknown):StudentProfile|null {
 if(!value||typeof value!=='object')return null;
 const v=value as Record<string,unknown>;
 if(typeof v.displayName!=='string'||!v.displayName.trim()||v.displayName.length>80)return null;
 if(v.track!=='explorer'&&v.track!=='creator'&&v.track!=='innovator')return null;
 return {displayName:v.displayName.trim(),track:v.track};
}
export function profileHttpStatus(state:StudentProfileState){return state.status==='ready'?200:state.status==='unauthenticated'?401:state.status==='forbidden'?403:503;}
