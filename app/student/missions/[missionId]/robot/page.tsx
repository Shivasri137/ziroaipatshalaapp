import { notFound } from 'next/navigation';
import RobotPractice from '../../../../../components/student/robot-practice';
import './robot.css';
export const dynamicParams = false;
export function generateStaticParams() { return [{ missionId: 'story' }]; }

export default async function Page({ params }: { params: Promise<{ missionId: string }> }) {
  if ((await params).missionId !== 'story') notFound();
  return <RobotPractice />;
}
