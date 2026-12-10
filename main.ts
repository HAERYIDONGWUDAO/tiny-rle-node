g=require('fs'),i=g.readdirSync('/input')[0],g.writeFileSync('/output/'+i.slice(0,-2)+'out',g.readFileSync('/input/'+i,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c))
