const fs=require('fs')
fs.mkdirSync('dist/assets',{recursive:true})
fs.copyFileSync('release.html','dist/index.html')
for(const f of fs.readdirSync('.'))if(/^index-.*\.(css|js)$/.test(f))fs.copyFileSync(f,'dist/assets/'+f)
const names=["1-CH06gdY6.png","10-BCEy8ogr.png","12-D8yfp5RU.png","15-QYLSNa2n.png","16-Dct5N36K.png","18-CsnWSDIK.png","2-MRYFh14-.png","20-BMlNwB6K.png","21-D9mnxYgD.png","22-CzV9zdlN.png","23-CSo0Y69L.png","3-CRr6T0SE.png","4-B7Xsvh_k.png","5-CYJ8wQXX.png","6-BnI-QswR.png","7-B2EH27Je.png","8-CgQ9OluW.png"]
for(const name of names)fs.copyFileSync(name.split('-')[0]+'.png','dist/assets/'+name)