import ProjectWorkspace from '../../../components/student/project-workspace';
import {getMission} from '../../../lib/student/missions';
import './projects.css';
export default async function Page({searchParams}:{searchParams:Promise<{mission?:string|string[]}>}){const {mission}=await searchParams;const id=typeof mission==='string'&&getMission(mission)?mission:'';return <ProjectWorkspace key={id} initialMission={id}/>;}
