export type CourseProgressDefinition={id:string;title:string;lessonIds:readonly string[]};
export type ProgressCatalog={courses:readonly CourseProgressDefinition[];missionIds:readonly string[];quizzes:readonly {id:string;total:number}[]};
export type VerifiedRecord={kind:'lesson';courseId:string;lessonId:string}|{kind:'mission';missionId:string}|{kind:'quiz';quizId:string;score:number};
export const rewardPolicy={lesson:10,mission:30,quiz:20,levelXP:100} as const;
// Pure calculation only. Caller must obtain verified records from an authorized server repository.
// Never accept these records directly from a client as evidence of completion.
export function summarizeProgress(catalog:ProgressCatalog,records:readonly VerifiedRecord[]){
 const lessons=new Set<string>(),missions=new Set<string>(),quizzes=new Map<string,number>();
 for(const r of records){
 if(r.kind==='lesson'&&catalog.courses.some(c=>c.id===r.courseId&&c.lessonIds.includes(r.lessonId)))lessons.add(JSON.stringify([r.courseId,r.lessonId]));
 if(r.kind==='mission'&&catalog.missionIds.includes(r.missionId))missions.add(r.missionId);
 if(r.kind==='quiz'){const q=catalog.quizzes.find(q=>q.id===r.quizId);if(q&&Number.isInteger(r.score)&&r.score>=0&&r.score<=q.total&&q.total>0)quizzes.set(q.id,Math.max(quizzes.get(q.id)??0,r.score));}
 }
 const courses=catalog.courses.map(c=>{const ids=[...new Set(c.lessonIds)];const completed=ids.filter(id=>lessons.has(JSON.stringify([c.id,id]))).length;return {id:c.id,title:c.title,completed,total:ids.length,percent:ids.length?Math.round(completed/ids.length*100):null};});
 const totalLessons=courses.reduce((n,c)=>n+c.total,0);
 const quizResults=catalog.quizzes.filter(q=>quizzes.has(q.id)).map(q=>({id:q.id,score:quizzes.get(q.id)!,total:q.total}));
 const passed=quizResults.filter(q=>q.score/q.total>=0.7).length;
 const xp=lessons.size*rewardPolicy.lesson+missions.size*rewardPolicy.mission+passed*rewardPolicy.quiz;
 const badges=[{title:'First steps',earned:lessons.size>=1},{title:'Course explorer',earned:courses.some(c=>c.total>0&&c.completed===c.total)},{title:'Mission builder',earned:missions.size>=1},{title:'Quiz achiever',earned:passed>=1}];
 return {courses,totalLessons,completedLessons:lessons.size,percent:totalLessons?Math.round(lessons.size/totalLessons*100):null,completedMissions:missions.size,totalMissions:new Set(catalog.missionIds).size,quizResults,xp,level:1+Math.floor(xp/rewardPolicy.levelXP),levelPercent:xp%rewardPolicy.levelXP,badges};
}
