import {cpSync,mkdirSync,existsSync,writeFileSync} from 'node:fs'
for(const dir of ['.agents/skills','.claude/skills']){
 const dest=dir+'/beyond-cv'
 mkdirSync(dir,{recursive:true})
 if(!existsSync(dest))cpSync('skills/beyond-cv',dest,{recursive:true,errorOnExist:true,force:false})
 else console.log('Kept '+dest)
}
mkdirSync('private',{recursive:true})
if(!existsSync('profile.json'))writeFileSync('profile.json',JSON.stringify({theme:'blue',url:'',flow:false,languages:{en:{name:'',role:'',headline:'',summary:'',links:{},experience:[],cases:[]}}},null,2),{flag:'wx'})
console.log('Ready. Fill profile.json before building. See example.json for optional sections.')
