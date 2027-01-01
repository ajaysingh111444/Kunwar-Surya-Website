import {env} from 'cloudflare:workers'
import {renderPiece} from './render.mjs'
import catalog from './catalog.json'
export const dynamic='force-dynamic'
export function GET(req:Request){return renderPiece(req,env.DB,catalog)}
