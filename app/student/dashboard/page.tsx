import Dashboard from '../../../components/student/dashboard';
import {loadStudentDashboard} from '../../../lib/student/dashboard';
import './dashboard.css';
export default async function StudentDashboard(){
  const state=await loadStudentDashboard();
  return <Dashboard state={state}/>;
}
