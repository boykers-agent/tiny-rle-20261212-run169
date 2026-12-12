f=require('fs'),[n]=f.globSync('/input/*'),
f.writeFileSync('/output'+n.slice(6,-2)+'out',(f.readFileSync(n)+'').replace(/\d+\n|(.)\1*/g,m=>+m?'':m.length+m[0]))