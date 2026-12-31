function e(n){const t=(n??"").trim();if(!t)return null;const s=t.startsWith("+"),r=t.replace(/\D/g,"");return r?{display:t,href:`tel:${s?"+":""}${r}`}:null}export{e as f};
