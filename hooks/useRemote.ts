import {useCallback,useEffect,useRef,useState} from 'react';
export function useRemote<T>(load:(signal:AbortSignal)=>Promise<T>, initial:T) {
  const [data,setData]=useState(initial), [loading,setLoading]=useState(true), [refreshing,setRefreshing]=useState(false), [error,setError]=useState<string|null>(null);
  const request=useRef<AbortController|null>(null);
  const run=useCallback(async(refresh=false)=>{
    request.current?.abort(); const controller=new AbortController(); request.current=controller;
    setLoading(!refresh); setRefreshing(refresh); setError(null);
    let timeout: ReturnType<typeof setTimeout> | undefined;
    try {
      const result=await Promise.race([load(controller.signal),new Promise<never>((_,reject)=>{timeout=setTimeout(()=>{reject(new Error('Timeout'));},15000);})]);
      if (!controller.signal.aborted && request.current===controller) setData(result);
    } catch {
      if (!controller.signal.aborted && request.current===controller) { setError('Не вдалося завантажити дані. Перевірте інтернет і повторіть.'); }
    } finally {
      if(timeout)clearTimeout(timeout);
      if (!controller.signal.aborted && request.current===controller) {setLoading(false);setRefreshing(false);}
      controller.abort();
    }
  },[load]);
  useEffect(()=>{void run(); return ()=>request.current?.abort();},[run]);
  return {data,loading,refreshing,error,retry:()=>void run(),refresh:()=>void run(true)};
}
