import {readFile,writeFile,mkdir,rm} from 'node:fs/promises';
const read=p=>readFile(p,'utf8');
const [worker,catalog,owner,landing,manifest]=await Promise.all(['worker/index.js','catalog.json','ui/owner.html','ui/landing.html','.openai/hosting.json'].map(read));
await rm('dist',{recursive:true,force:true});
await mkdir('dist/server',{recursive:true});await mkdir('dist/.openai',{recursive:true});
const constants='const CATALOG='+JSON.stringify(JSON.parse(catalog))+';\nconst OWNER_HTML='+JSON.stringify(owner)+';\nconst LANDING_HTML='+JSON.stringify(landing)+';\n';
await writeFile('dist/server/index.js',constants+worker);
await writeFile('dist/.openai/hosting.json',manifest);
console.log('Built Worker');
