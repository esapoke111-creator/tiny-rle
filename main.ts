k=require('fs'),e=k.globSync('/input/*')[0],
k.writeFileSync(e.replace(/in/g,'out'),(k.readFileSync(e)+'').replace(/^.*\n|(.)\1*/g,(a,b)=>b?a.length+b:''))