window.DUKAA={url:'https://zoayhdnxklyduotgqbdc.supabase.co',key:'sb_publishable_a_pHFE3zTWjmNmpOwqt-Iw_SCuEU-J1',wa:'243971601855'};
const SYM={USD:'$',CDF:'FC',XAF:'FCFA',XOF:'FCFA',KES:'KSh',RWF:'FRw',UGX:'USh',TZS:'TSh',BIF:'FBu',NGN:'₦',GHS:'GH₵'};
const STAT={nouvelle:'Nouvelle',en_preparation:'En préparation',livree:'Livrée',annulee:'Annulée'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=(n,d)=>Math.round(n).toLocaleString('fr-FR').replace(/\s/g,'\u00a0')+'\u00a0'+(SYM[d]||d);
const normTel=v=>{v=String(v).replace(/[\s().-]/g,'');return v.startsWith('00')?'+'+v.slice(2):v};
