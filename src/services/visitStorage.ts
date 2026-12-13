import { spots } from '../data/places';
import { validDate, type Visits, type StoragePayload } from '../domain/types';
export const STORAGE_KEY='footprint.visits.v1';
type Store = Pick<Storage,'getItem'|'setItem'>;
export function readVisits(store: Store = localStorage): {visits:Visits; error:string} {
 try { const raw=store.getItem(STORAGE_KEY); if(raw===null)return {visits:{},error:''}; const data=JSON.parse(raw);
 if(data?.schemaVersion!==1)return {visits:{},error:'数据版本不兼容，请先备份浏览器数据。当前为只读模式。'};
 if(!data.visits||typeof data.visits!=='object'||Array.isArray(data.visits))throw Error();
 for(const [id,r] of Object.entries(data.visits) as [string,any][]) {
 if(!spots.some(s=>s.id===id)||!r||r.spotId!==id||!validDate(r.visitedAt)||typeof r.note!=='string'||r.note.length>500||typeof r.updatedAt!=='string'||isNaN(Date.parse(r.updatedAt))||!(r.photoDataUrl===null||(typeof r.photoDataUrl==='string'&&/^data:image\/jpeg;base64,/.test(r.photoDataUrl)&&r.photoDataUrl.length<=250*1024)))throw Error();
 } return {visits:data.visits,error:''};
 } catch { return {visits:{},error:'无法读取本地记录，原数据未被覆盖。请先备份浏览器数据，恢复后刷新重试。当前为只读模式。'}; }
}
export function writeVisits(visits:Visits, store:Store=localStorage) { const payload:StoragePayload={schemaVersion:1,visits}; try {store.setItem(STORAGE_KEY,JSON.stringify(payload));}catch {throw Error('保存失败，本地存储不可用或空间不足。请移除照片后重试。');} }
