const fs=require('fs');const data=JSON.parse(fs.readFileSync('data.json','utf8'));fs.writeFileSync('snapshot.js','window.AY_SNAPSHOT='+JSON.stringify(data).replace(/</g,'\\u003c')+';');
