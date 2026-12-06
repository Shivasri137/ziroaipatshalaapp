import {readCurrentStudentProfile} from '../../../../lib/student/profile.server';
import {profileHttpStatus} from '../../../../lib/student/profile';
export async function GET(){const state=await readCurrentStudentProfile();return Response.json(state,{status:profileHttpStatus(state),headers:{'Cache-Control':'private, no-store'}});}
