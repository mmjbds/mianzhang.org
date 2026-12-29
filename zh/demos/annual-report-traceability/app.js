const dataUrl='data.json';
const el={sample:document.querySelector('#sample'),meta:document.querySelector('#sample-meta'),rows:document.querySelector('#rows'),total:document.querySelector('#total'),title:document.querySelector('#detail-title'),fields:document.querySelector('#fields'),checks:document.querySelector('#checks'),caption:document.querySelector('#check-caption'),scope:document.querySelector('#scope-check')};
let data=[]; const zh=document.documentElement.lang.startsWith('zh'); const label=(cn,en)=>zh?cn:en;
function esc(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
const enFields = 'Cash and bank balances|Accounts receivable|Inventories|Total current assets|Fixed assets|Construction in progress|Total assets|Short-term loans|Accounts payable|Total current liabilities|Long-term loans|Total liabilities|Total equity|Equity attributable to owners of the parent|Retained earnings|Total operating revenue|Operating revenue|Total operating costs|Operating cost|Selling expenses|Administrative expenses|Research and development|Finance expenses|Operating profit|Profit before tax|Income tax expense|Net profit|Net profit attributable to owners of the parent|Net operating cash flow|Net investing cash flow|Net financing cash flow|Closing cash and cash equivalents'.split('|');
const sampleName = s => label('样本 ','Sample ')+s.id;
const count = s => s.hit+'/'+s.total;
function renderDetail(){
 const s=data.find(x=>x.id===el.sample.value);document.querySelector('#breakdown').open=!!s.hit;document.querySelector('#no-hit').hidden=!!s.hit;
 el.title.textContent=sampleName(s)+' · '+count(s);
 el.meta.textContent=sampleName(s)+' · '+count(s)+label(' 项命中',' fields found');
 el.rows.querySelectorAll('button').forEach(b=>{
  const active=b.dataset.id===s.id;
  b.classList.toggle('selected',active);
  b.setAttribute('aria-pressed',String(active));
 });
 el.fields.innerHTML=Object.keys(data.find(x=>x.id==='C').details).map((name,i)=>{
  const v=s.details[name];
  const page=v?.page ? sampleName(s)+label(' · 第 ',' · p. ')+v.page+label(' 页','') : label('无页码记录','No page recorded');
  let amount=label('待核对','Pending review');
  if(v)amount=v.unit==='元'?Number(v.value).toLocaleString('en-US',{maximumFractionDigits:8})+label(' 元',' CNY'):label('原表单位待核对','Verify source units');
  return '<div class="field-row '+(v?'':'pending')+'"><strong>'+esc(label(name,enFields[i]))+'</strong><span>'+esc(page)+'</span><small>'+esc(amount)+'</small></div>';
 }).join('');
 const eq=s.check.find(x=>x.check.startsWith('资产'));
 const margin=s.check.find(x=>x.check.startsWith('毛利率'));
 el.checks.textContent=eq?(eq.passed?label('恒等式通过','Identity matched'):label('差异待查','Discrepancy')):label('无恒等式记录','No identity check recorded');
 el.caption.textContent=sampleName(s)+(margin?label(' · 毛利率复核提示 ',' · Gross margin note ')+margin.detail.replace('毛利率 ',''):'');
 el.scope.textContent=el.checks.textContent;
}
fetch(dataUrl).then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{
 data=d.samples;
 const hit=data.reduce((n,s)=>n+s.hit,0);
 el.sample.innerHTML=data.map(s=>'<option value="'+s.id+'">'+sampleName(s)+'</option>').join('');
 el.sample.value='B';
 el.rows.innerHTML=data.map(s=>'<button class="hit-row '+(s.hit?'':'empty')+'" data-id="'+s.id+'"><span>'+sampleName(s)+'</span><strong>'+count(s)+'</strong><span class="bar"><i style="width:'+s.hit/s.total*100+'%"></i></span><small>'+Math.round(s.hit/s.total*100)+'%</small></button>').join('');
 el.total.textContent=hit+'/384 · '+label('命中科目数。原表单位不明或换算待确认的金额暂不展示。','fields found. Amounts with uncertain units or conversions are withheld.');
 el.sample.addEventListener('change',renderDetail);
 el.rows.addEventListener('click',e=>{
  const row=e.target.closest('button');
  if(!row)return;
  el.sample.value=row.dataset.id;
  renderDetail();
  el.title.tabIndex=-1;
  el.title.focus({preventScroll:true});
  el.title.scrollIntoView({block:'start'});
 });
 renderDetail();
}).catch(()=>{el.rows.textContent=label('未能载入样本，请重新加载。','Unable to load samples. Please reload.')});
