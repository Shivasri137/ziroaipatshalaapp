export type DashboardData = {
  displayName: string;
  track: string | null;
  courses: {id:string; title:string; completed:number; total:number}[];
  recentLessons: {id:string; title:string; courseTitle:string}[];
  missions: {id:string; title:string; status:'upcoming'|'completed'}[];
  achievements: {id:string; title:string}[];
};
export type DashboardState = {kind:'preview'} | {kind:'ready'; data:DashboardData};
export function courseProgress(completed:number,total:number):number {
  if (!Number.isFinite(completed)||!Number.isFinite(total)||total<=0) return 0;
  return Math.round(Math.min(100,Math.max(0,completed/total*100)));
}
export function dashboardMetrics(data:DashboardData) {
  return {courses:data.courses.length, lessons:data.courses.reduce((sum,c)=>sum+Math.max(0,Math.min(c.completed,c.total)),0), missions:data.missions.filter(m=>m.status==='completed').length, achievements:data.achievements.length};
}
// Replace only after shared server authentication and student-scoped queries are available.
export async function loadStudentDashboard():Promise<DashboardState> {
  return {kind:'preview'};
}
