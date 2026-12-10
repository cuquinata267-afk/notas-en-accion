import { useReducer } from 'react';
import { counter } from './counter.mjs';
export default function Counter() {
  const [count, dispatch] = useReducer(counter, 0);
  return <main style={{maxWidth:440,margin:'10vh auto',padding:32,textAlign:'center',fontFamily:'system-ui',border:'1px solid #ccc',borderRadius:20}}>
    <h1>Contador React</h1><p>Proyecto de CI/CD en OCI</p>
    <output aria-label="Conteo" style={{display:'block',fontSize:64,margin:24}}>{count}</output>
    <div style={{display:'flex',gap:8,justifyContent:'center'}}>
      <button onClick={()=>dispatch('decrement')}>Disminuir</button>
      <button onClick={()=>dispatch('increment')}>Incrementar</button>
      <button onClick={()=>dispatch('reset')}>Reiniciar</button>
    </div><p><a href="/notas">Volver a Notas en Acción</a></p>
  </main>;
}
