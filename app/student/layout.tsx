import type { ReactNode } from 'react';
import StudentShell from '../../components/student/shell';
import './student.css';
export default function StudentLayout({children}:{children:ReactNode}) {
  return <StudentShell>{children}</StudentShell>;
}
