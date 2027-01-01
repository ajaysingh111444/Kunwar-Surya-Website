// Assemble a disposable deployment candidate without changing Hosted or publishing.
import {cpSync,existsSync,mkdirSync} from 'node:fs'
if(!existsSync('dist/web/index.html'))throw Error('Run npm run build first')
if(existsSync('candidate'))throw Error('Move the older candidate aside before rebuilding.')
mkdirSync('candidate')
cpSync('Hosted','candidate',{recursive:true,filter:p=>!/(^|[\\/])(node_modules|public|\.wrangler|dist|\.next|\.git|\.env.*|\.dev.vars.*)$/.test(p)})
cpSync('dist/web','candidate/public',{recursive:true})
console.log('Staged React documents with the original hosted backend. No deployment performed.')
