import { describe, it, expect } from 'vitest';
import { cityProgress, visitedCityCount, visitedSpotCount } from './visitSelectors';
import { readVisits, writeVisits } from '../services/visitStorage';
import { validDate, today, type Visits } from './types';
const record={spotId:'elephant-trunk-hill',visitedAt:'2024-02-29',note:'旅行',photoDataUrl:null,updatedAt:new Date().toISOString()};
describe('记录与统计',()=>{
 it('新增、编辑、跨城市与删除均从记录派生',()=>{const visits:Visits={};expect(visitedSpotCount(visits)).toBe(0);visits[record.spotId]=record;expect(cityProgress(visits,'guilin')).toBe(33);expect(visitedCityCount(visits)).toBe(1);visits[record.spotId]={...record,note:'修改'};expect(visitedSpotCount(visits)).toBe(1);visits['nanhu-park']={...record,spotId:'nanhu-park'};expect(visitedCityCount(visits)).toBe(2);delete visits[record.spotId];expect(cityProgress(visits,'guilin')).toBe(0);expect(cityProgress(visits,'missing')).toBe(0);});
 it('校验真实日期和上下限',()=>{expect(validDate(today())).toBe(true);for(const d of ['','1899-12-31','2999-01-01','2023-02-29','2024-04-31'])expect(validDate(d)).toBe(false);});
 it('存储往返和空数据',()=>{let raw:string|null=null;const store={getItem:()=>raw,setItem:(_k:string,v:string)=>{raw=v;}};expect(readVisits(store).visits).toEqual({});writeVisits({[record.spotId]:record},store);expect(readVisits(store).visits[record.spotId]).toEqual(record);});
 it('损坏、不兼容和无效字段不覆盖原数据',()=>{for(const raw of ['{',JSON.stringify({schemaVersion:2}),JSON.stringify({schemaVersion:1,visits:{bad:record}}),JSON.stringify({schemaVersion:1,visits:{[record.spotId]:{...record,visitedAt:'2024-02-30'}}})]){let writes=0;const result=readVisits({getItem:()=>raw,setItem:()=>{writes++;}});expect(result.error).not.toBe('');expect(writes).toBe(0);}});
 it('读取及写入失败明确报错',()=>{const store={getItem:()=>{throw Error();},setItem:()=>{throw Error();}};expect(readVisits(store).error).not.toBe('');expect(()=>writeVisits({},store)).toThrow('保存失败');});
});
