import { notFound } from 'next/navigation';
import PosterPractice from '../../../../../components/student/poster-practice';
import './poster-practice.css';

export default async function Page({ params }: { params: Promise<{ missionId: string }> }) {
  if ((await params).missionId !== 'poster') notFound();
  return <PosterPractice />;
}
