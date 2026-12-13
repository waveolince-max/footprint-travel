export type VisitRecord = { spotId: string; visitedAt: string; note: string; photoDataUrl: string | null; updatedAt: string };
export type Visits = Record<string, VisitRecord>;
export type StoragePayload = { schemaVersion: 1; visits: Visits };
export function today() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
export function validDate(value: unknown): value is string { if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value)||value<'1900-01-01'||value>today())return false; const d=new Date(value+'T12:00:00Z'); return !isNaN(d.getTime())&&d.toISOString().slice(0,10)===value; }
