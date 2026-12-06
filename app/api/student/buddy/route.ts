import {buddyReply} from '../../../../lib/student/buddy';
export async function POST(request:Request){
 const headers={'Cache-Control':'no-store'};
 const fail=(error:string,status:number)=>Response.json({error},{status,headers});
 if(request.headers.get('content-type')?.split(';')[0].trim()!=='application/json')return fail('JSON required',415);
 try{
 const reader=request.body?.getReader();if(!reader)return fail('Invalid request',400);
 const decoder=new TextDecoder();let raw='',size=0;
 while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>512){await reader.cancel();return fail('Request too large',413);}raw+=decoder.decode(value,{stream:true});}raw+=decoder.decode();
 const reply=buddyReply(JSON.parse(raw));return reply?Response.json(reply,{headers}):fail('Choose a supported topic and action',400);
 }catch{return fail('Invalid request',400);}
}
