import {StudentBadge,StudentCard,StudentProgress} from './ui';
import {courseProgress,dashboardMetrics,type DashboardState} from '../../lib/student/dashboard';
const paths=[
  {name:'Explorer',age:'7–10',description:'Discover AI through visual activities and stories.'},
  {name:'Creator',age:'11–14',description:'Explore prompts, data and creative AI projects.'},
  {name:'Innovator',age:'15–18',description:'Learn programming, machine learning and AI applications.'},
];
function Empty({preview,message}:{preview:boolean;message:string}){
  return <p className="zs-empty">{preview?'Available when your student account is connected.':message}</p>;
}
export default function Dashboard({state}:{state:DashboardState}){
  const data=state.kind==='ready'?state.data:null;
  const metrics=data?dashboardMetrics(data):null;
  const active=data?.courses.find(c=>c.total>0&&c.completed<c.total);
  const upcoming=data?.missions.filter(m=>m.status==='upcoming')??[];
  const completed=data?.missions.filter(m=>m.status==='completed')??[];
  const preview=!data;
  return <>
    <section className="zs-hero"><StudentBadge>LEARN · BUILD · LAUNCH</StudentBadge><h1>Welcome, {data?.displayName||'young innovator'}!</h1><p>Your AI learning journey starts here.</p><a className="zs-button" href="#learning-paths">Explore learning paths</a></section>
    {preview&&<p className="zs-dashboard-notice" role="status">Dashboard preview — no student account or learning records are connected.</p>}
    <section aria-labelledby="overview-title"><h2 id="overview-title">Your learning overview</h2><div className="zs-metrics-grid">
      {([{label:'Enrolled courses',value:metrics?.courses},{label:'Lessons completed',value:metrics?.lessons},{label:'Missions completed',value:metrics?.missions},{label:'Achievements',value:metrics?.achievements}]).map(m=><StudentCard key={m.label}><h3>{m.label}</h3><p className="zs-metric">{m.value??'—'}</p><p className="zs-muted">{preview?'Not connected':'Your learning record'}</p></StudentCard>)}
    </div></section>
    <div className="zs-dashboard-grid">
      <section aria-labelledby="continue-title"><h2 id="continue-title">Continue learning</h2><StudentCard>{active?<><h3>{active.title}</h3><StudentProgress value={courseProgress(active.completed,active.total)} label="Course progress"/><p className="zs-muted">Lesson navigation arrives with the lesson engine.</p></>:<Empty preview={preview} message="No unfinished courses yet. Explore your learning path below."/>}</StudentCard></section>
      <section aria-labelledby="profile-title"><h2 id="profile-title">My learning profile</h2><StudentCard><StudentBadge>{data?.track??'Track not assigned'}</StudentBadge><p>{data?.displayName??'Student profile not connected'}</p><p className="zs-muted">Your learning track is assigned through your student account.</p></StudentCard></section>
      <section aria-labelledby="courses-title"><h2 id="courses-title">My courses</h2><StudentCard>{data?.courses.length?<ul className="zs-dashboard-list">{data.courses.map(c=><li key={c.id}><strong>{c.title}</strong><StudentProgress label="Completion" value={courseProgress(c.completed,c.total)}/></li>)}</ul>:<Empty preview={preview} message="No enrolled courses yet."/>}</StudentCard></section>
      <section aria-labelledby="recent-title"><h2 id="recent-title">Recent lessons</h2><StudentCard>{data?.recentLessons.length?<ul className="zs-dashboard-list">{data.recentLessons.map(l=><li key={l.id}><strong>{l.title}</strong><p>{l.courseTitle}</p></li>)}</ul>:<Empty preview={preview} message="Your recently viewed lessons will appear here."/>}</StudentCard></section>
      <section aria-labelledby="missions-title"><h2 id="missions-title">Mission Lab</h2><StudentCard><h3>Upcoming missions</h3>{upcoming.length?<ul className="zs-dashboard-list">{upcoming.map(m=><li key={m.id}>{m.title}</li>)}</ul>:<Empty preview={preview} message="No upcoming missions."/>}<h3>Completed missions</h3>{completed.length?<ul className="zs-dashboard-list">{completed.map(m=><li key={m.id}>{m.title}</li>)}</ul>:<Empty preview={preview} message="Completed missions will appear here."/>}</StudentCard></section>
      <section aria-labelledby="achievements-title"><h2 id="achievements-title">Achievements</h2><StudentCard>{data?.achievements.length?<ul className="zs-dashboard-list">{data.achievements.map(a=><li key={a.id}>{a.title}</li>)}</ul>:<Empty preview={preview} message="Your earned achievements will appear here."/>}</StudentCard></section>
    </div>
    <section id="learning-paths" aria-labelledby="paths-title"><h2 id="paths-title">Explore learning paths</h2><div className="zs-grid">{paths.map(path=><StudentCard key={path.name}><StudentBadge>Ages {path.age}</StudentBadge><h3>ZIRO {path.name}</h3><p>{path.description}</p><p className="zs-muted">Curriculum coming in a later milestone.</p></StudentCard>)}</div></section>
  </>;
}
