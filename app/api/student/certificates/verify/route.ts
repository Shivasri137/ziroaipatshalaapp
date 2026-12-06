import {isVerificationId} from '../../../../../lib/student/certificates';
export function GET(request:Request){const id=new URL(request.url).searchParams.get('id');const headers={'Cache-Control':'no-store'};if(!isVerificationId(id))return Response.json({status:'invalid_identifier'},{status:400,headers});return Response.json({status:'verification_unavailable'},{status:503,headers});}
