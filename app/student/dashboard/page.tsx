import Dashboard from '../../../components/student/dashboard';
import DashboardPreview from '../../../components/student/dashboard-preview';
import {loadStudentDashboard} from '../../../lib/student/dashboard';
import './dashboard.css';
export default async function StudentDashboard(){
  const state=await loadStudentDashboard();
  return state.kind === 'preview' ? <DashboardPreview /> : <Dashboard state={state} />;
}
