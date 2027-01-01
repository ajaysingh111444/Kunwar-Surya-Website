import {env} from "cloudflare:workers";
import {getChatGPTUser} from "../chatgpt-auth";
import {handle} from "./handler.mjs";
export const dynamic="force-dynamic";
export async function POST(req:Request){
 const config=env as Cloudflare.Env & {KS_BOOTSTRAP_EMAIL?:string};
 return handle(req,config.DB,await getChatGPTUser(),config.KS_BOOTSTRAP_EMAIL);
}
