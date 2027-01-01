export const ZODIAC_NAMES=['牡羊座','牡牛座','双子座','蟹座','獅子座','乙女座','天秤座','蠍座','射手座','山羊座','水瓶座','魚座'];
export const ANIMAL_NAMES=['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
export const BLOOD_TYPES=['A','B','O','AB'];
const boundaries=[20,19,21,20,21,22,23,23,23,24,22,22];
const signsFromJan=[9,10,11,0,1,2,3,4,5,6,7,8];
export function leap(y){return y%4===0&&(y%100!==0||y%400===0)}
export function daysInMonth(y,m){return [31,leap(y)?29:28,31,30,31,30,31,31,30,31,30,31][m-1]||0;}
export function validDate(y,m,d){return [y,m,d].every(Number.isInteger)&&y>=1900&&y<=2027&&m>=1&&m<=12&&d>=1&&d<=daysInMonth(y,m);}
export function signOf(m,d){const i=signsFromJan[m-1];return (i+(d>=boundaries[m-1]?1:0))%12;}
export function animalOf(y){return ((y-2020)%12+12)%12}
export function validateData(data){return data?.year===2027&&JSON.stringify(data.dimensions.sign)===JSON.stringify(ZODIAC_NAMES)&&JSON.stringify(data.dimensions.animal)===JSON.stringify(ANIMAL_NAMES)&&JSON.stringify(data.dimensions.blood)===JSON.stringify(BLOOD_TYPES)&&Array.isArray(data.ranks)&&data.ranks.length===12&&data.ranks.every(a=>Array.isArray(a)&&a.length===12&&a.every(b=>Array.isArray(b)&&b.length===4))&&data.ranks.flat(2).sort((a,b)=>a-b).every((r,i)=>r===i+1);}
export function lookup(data,y,m,d,blood){if(!validDate(y,m,d))throw Error('正しい生年月日を入力してください。');const sign=signOf(m,d),animal=animalOf(y);let ranks;if(blood==='?')ranks=BLOOD_TYPES.map((type,i)=>({blood:type,rank:data.ranks[sign][animal][i]}));else {const i=BLOOD_TYPES.indexOf(blood);if(i<0)throw Error('血液型を選択してください。');ranks=[{blood,rank:data.ranks[sign][animal][i]}]}return {sign:ZODIAC_NAMES[sign],animal:ANIMAL_NAMES[animal],ranks};}
