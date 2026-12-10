g=require('fs'),n=g.readdirSync('/input')[0],g.writeFileSync('/output/'+n.slice(0,-2)+'out',g.readFileSync('/input/'+n,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c))
