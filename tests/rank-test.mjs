import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validateData,validDate,daysInMonth,animalOf,signOf,lookup,BLOOD_TYPES,ZODIAC_NAMES,ANIMAL_NAMES} from '../rank.mjs';
const data=JSON.parse(readFileSync(new URL('../data/ranks.json',import.meta.url),'utf8'));
let tests=0;function eq(a,b){assert.deepEqual(a,b);tests++}
eq(validateData(data),true);
eq(validateData({...data,ranks:data.ranks.slice(0,11)}),false);
eq(daysInMonth(2000,2),29);eq(daysInMonth(1900,2),28);eq(daysInMonth(2024,2),29);eq(daysInMonth(2027,2),28);
eq(validDate(2024,2,29),true);eq(validDate(2023,2,29),false);eq(validDate(2020,4,31),false);eq(validDate(2020,1,0),false);eq(validDate(1899,1,1),false);eq(validDate(2028,1,1),false);eq(validDate(2000,1,1.5),false);
for(const [month,boundary] of [20,19,21,20,21,22,23,23,23,24,22,22].map((d,i)=>[i+1,d])){
 const current=(month+9)%12;
 eq(signOf(month,boundary),current);
 eq(signOf(month,boundary-1),(current+11)%12);
}
let seen=new Set();
for(let a=0;a<12;a++){
 const y=2008+a;eq(animalOf(y),a);
 for(let month=1;month<=12;month++){
  let s=signOf(month,15);
  for(let b=0;b<4;b++){
   const res=lookup(data,y,month,15,BLOOD_TYPES[b]);
   eq(res.sign,ZODIAC_NAMES[s]);eq(res.animal,ANIMAL_NAMES[a]);eq(res.ranks[0].rank,data.ranks[s][a][b]);
   seen.add(res.ranks[0].rank);
  }
 }
}
eq(seen.size,576);
eq(lookup(data,2001,8,10,'A').ranks[0].rank,1);
eq(lookup(data,2020,9,10,'O').ranks[0].rank,2);
eq(lookup(data,2000,5,8,'B').ranks[0].rank,3);
eq(lookup(data,2022,11,12,'AB').ranks[0].rank,576);
eq(lookup(data,2001,8,10,'?').ranks.length,4);
assert.throws(()=>lookup(data,2023,2,29,'A'));tests++;
assert.throws(()=>lookup(data,2024,2,29,'invalid'));tests++;
console.log(tests+' assertions passed; all 576 ranks verified');
