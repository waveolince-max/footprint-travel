import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Visits } from '../domain/types';
import { readVisits, writeVisits } from './visitStorage';
const Context=createContext<{visits:Visits;error:string;commit:(next:Visits)=>void}>({visits:{},error:'',commit:()=>{}});
export function VisitProvider({children}:{children:ReactNode}) { const [initial]=useState(()=>{try{return readVisits();}catch{return {visits:{},error:'本地存储不可用，当前为只读模式。'};}}); const [visits,setVisits]=useState(initial.visits); function commit(next:Visits){if(initial.error)throw Error(initial.error);writeVisits(next);setVisits(next);} return <Context.Provider value={{visits,error:initial.error,commit}}>{initial.error&&<p role="alert" className="storage-error">{initial.error}</p>}{children}</Context.Provider>; }
export const useVisits=()=>useContext(Context);
