import type {StudentProfileState} from './profile';
// Shared authenticated repository not available. Never trust client identity.
export async function readCurrentStudentProfile():Promise<StudentProfileState>{return {status:'unavailable'};}
