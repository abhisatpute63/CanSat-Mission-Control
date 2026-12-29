(()=>{
'use strict';
const $=id=>document.getElementById(id);
const dict={
 title:['Mission control','मिशन नियंत्रण','मोहिम नियंत्रण'],subtitle:['Atmospheric research • Telemetry station','वायुमंडलीय अनुसंधान • टेलीमेट्री केंद्र','वातावरणीय संशोधन • टेलिमेट्री केंद्र'],connect:['Connect','जोड़ें','जोडा'],disconnect:['Disconnect','कनेक्शन हटाएँ','जोडणी तोडा'],sim:['Simulation','सिमुलेशन','अनुकरण'],orientation:['3D orientation','त्रिआयामी अभिविन्यास','त्रिमितीय अभिमुखता'],horizon:['Artificial horizon','कृत्रिम क्षितिज','कृत्रिम क्षितिज'],health:['Sensor health','सेंसर स्थिति','सेन्सर स्थिती'],recording:['Mission recording','मिशन रिकॉर्डिंग','मोहिम नोंदणी'],record:['Record','रिकॉर्ड करें','नोंद सुरू'],stop:['Stop','रोकें','थांबवा'],csv:['Export CSV','CSV डाउनलोड','CSV डाउनलोड'],footer:['Local telemetry • Estimated attitude • Simulation is synthetic','स्थानीय टेलीमेट्री • अनुमानित अभिविन्यास • कृत्रिम डेटा','स्थानिक टेलिमेट्री • अंदाजित अभिमुखता • कृत्रिम डेटा'],offline:['Disconnected','डिस्कनेक्टेड','जोडणी नाही'],connecting:['Connecting','जुड़ रहा है','जोडणी सुरू'],live:['Connected','कनेक्टेड','जोडणी झाली'],simulation:['SIMULATION • Synthetic data','सिमुलेशन • कृत्रिम डेटा','अनुकरण • कृत्रिम डेटा'],stale:['Stale telemetry','पुराना डेटा','जुना डेटा'],error:['Connection failed. Check URL, network and browser permissions.','कनेक्शन विफल। URL, नेटवर्क और ब्राउज़र अनुमति जाँचें।','जोडणी अयशस्वी. URL, नेटवर्क आणि ब्राउझर परवानगी तपासा.'],mixed:['HTTPS hosting may block local HTTP. Use local hosting or an HTTPS bridge.','HTTPS स्थानीय HTTP को रोक सकता है। स्थानीय होस्टिंग या HTTPS ब्रिज उपयोग करें।','HTTPS स्थानिक HTTP रोखू शकते. स्थानिक होस्टिंग किंवा HTTPS ब्रिज वापरा.'],invalid:['Enter a valid HTTP(S) URL.','सही HTTP(S) URL डालें।','योग्य HTTP(S) URL द्या.'],ok:['OK','ठीक','ठीक'],bad:['ERROR','त्रुटि','त्रुटी'],READY:['READY','तैयार','तयार'],ASCENDING:['ASCENDING','ऊपर जा रहा','वर जात आहे'],DESCENDING:['DESCENDING','नीचे आ रहा','खाली येत आहे'],LANDED:['LANDED','उतर गया','उतरले'],STATIONARY:['STATIONARY','स्थिर','स्थिर'],'SENSOR ERROR':['SENSOR ERROR','सेंसर त्रुटि','सेन्सर त्रुटी']};
Object.assign(dict,{
 overview:['Overview','अवलोकन','आढावा'],atmosphere:['Atmospheric data','वायुमंडलीय डेटा','वातावरणीय डेटा'],motion:['Motion analysis','गति विश्लेषण','गती विश्लेषण'],logs:['Mission logs','मिशन लॉग','मोहिम नोंदी'],settings:['Settings','सेटिंग्स','सेटिंग्ज'],theme:['Switch theme','थीम बदलें','थीम बदला'],alerts:['Warnings','चेतावनियाँ','इशारे'],connection:['Connection settings','कनेक्शन सेटिंग्स','जोडणी सेटिंग्ज'],endpointLabel:['Telemetry URL','टेलीमेट्री URL','टेलिमेट्री URL'],retryLabel:['Automatic reconnection','स्वचालित पुनः कनेक्शन','स्वयंचलित पुनर्जोडणी'],heightLabel:['Peak altitude (m)','अधिकतम ऊँचाई (m)','कमाल उंची (m)'],speedLabel:['Descent speed (m/s)','अवरोहण गति (m/s)','उतरण्याचा वेग (m/s)'],durationLabel:['Mission duration (s)','मिशन अवधि (s)','मोहिम कालावधी (s)'],simHelp:['Duration must exceed altitude divided by descent speed.','अवधि ऊँचाई / अवरोहण गति से अधिक होनी चाहिए।','कालावधी उंची / उतरण्याचा वेग यापेक्षा जास्त हवा.'],packetLabel:['Packet','पैकेट','पॅकेट'],timeLabel:['Time (s)','समय (s)','वेळ (s)'],altLabel:['Altitude (m)','ऊँचाई (m)','उंची (m)'],sourceLabel:['Source','स्रोत','स्रोत'],zoom:['Zoom','ज़ूम','झूम'],full:['Fullscreen','पूर्ण स्क्रीन','पूर्ण स्क्रीन'],latest:['Latest','नवीनतम','नवीनतम'],weak:['Weak Wi-Fi signal','कमज़ोर Wi-Fi सिग्नल','कमकुवत Wi-Fi सिग्नल'],abnormal:['Abnormal sensor reading','असामान्य सेंसर रीडिंग','असामान्य सेन्सर मूल्य'],clear:['No active warnings','कोई चेतावनी नहीं','सक्रिय इशारे नाहीत'],failed:['Sensor failure','सेंसर विफल','सेन्सर बिघाड']});
let page='overview', events=[], activeWarnings=[], profile={height:300,speed:8.6,duration:60};const pages=['overview','atmosphere','motion','logs','settings'];const views=Array.from({length:8},()=>({zoom:1,offset:0}));
// Store each view separately. No credentials or telemetry go into browser storage.
const offsets = {};
let restoring = true;
try {
  const saved = JSON.parse(sessionStorage.getItem('cansat.views') || '{}');
  if (pages.includes(saved.page)) page = saved.page;
  Object.assign(offsets, saved.offsets);
} catch {}
function remember() {
  if (restoring) return;
  offsets[page] = window.scrollY;
  try { sessionStorage.setItem('cansat.views', JSON.stringify({page, offsets})); } catch {}
}
window.addEventListener('pagehide', remember);
if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';

function navigate(p) {
  const changed = page !== p;
  if (changed) remember();
  page = p;
  for (const k of pages) $(k).hidden = k !== p;
  $('pageTitle').textContent = tr(p);
  $('metrics').hidden = p !== 'overview';
  $('metrics').style.display = p === 'overview' ? '' : 'none';
  for (const b of $('nav').children) {
    const current = b.dataset.page === p;
    b.classList.toggle('active', current);
    if (current) b.setAttribute('aria-current','page');
    else b.removeAttribute('aria-current');
  }
  if (page === "logs") renderWindow(true);
  draw();
  if (changed || restoring) window.scrollTo(0, offsets[p] || 0);
}
function nav() {
  if (!$('nav').children.length) {
    for (const p of pages) {
      const b = document.createElement('button');
      b.dataset.page = p;
      b.onclick = () => navigate(p);
      $('nav').append(b);
    }
  }
  for (const b of $('nav').children) b.textContent = tr(b.dataset.page);
  navigate(page);
}
$('nav').onkeydown = e => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const buttons = [...$('nav').children], i = buttons.indexOf(e.target);
  const next = {ArrowDown:i+1, ArrowRight:i+1, ArrowUp:i-1, ArrowLeft:i-1,
                Home:0, End:buttons.length-1}[e.key];
  if (next === undefined || i < 0) return;
  e.preventDefault();
  buttons[(next + buttons.length) % buttons.length].focus();
};
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !document.fullscreenElement &&
      !e.target.matches('input,select,textarea,[contenteditable]')) {
    $('nav').querySelector('[aria-current]').focus();
  }
});

let feedbackTimer;
function feedback(message) {
  const box = $('feedback');
  clearTimeout(feedbackTimer);
  box.textContent = message;
  feedbackTimer = setTimeout(() => box.textContent = '', 2000);
}
document.addEventListener('click', e => {
  const button = e.target.closest('button');
  if (!button) return;
  button.classList.add('pressed');
  setTimeout(() => button.classList.remove('pressed'), 260);
}, true);

// A fixed-height window in newest-first order. Preserve the viewed packet
// when new samples arrive while the reader is away from the top.
const logBox = $('logBox');
const rowHeight = parseFloat(getComputedStyle(logBox).getPropertyValue('--row-height'));
let logTop = 0, logLength = 0, windowKey = '';
function renderWindow(force = false) {
  if (page !== 'logs') return;
  const n = rows.length;
  const height = logBox.clientHeight;
  if (height > 0 && n > 0 && logTop > 0) {
    logTop = Math.min(logTop,Math.max(0,(n+1)*rowHeight - height));
  }
  const start = Math.max(0, Math.floor(logTop / rowHeight) - 5);
  const end = Math.min(n, Math.ceil((logTop + logBox.clientHeight) / rowHeight) + 5);
  const key = [lang,n,start,end,Math.floor(logTop/rowHeight)].join('/');
  if (key !== windowKey || force) {
    windowKey = key;
    const fragment = document.createDocumentFragment();
    function gap(size) {
      if (!size) return;
      const row = document.createElement('tr');
      row.setAttribute('aria-hidden','true');
      const cell = row.insertCell();
      cell.colSpan = 4;
      cell.className = 'gap';
      cell.style.height = size * rowHeight + 'px';
      fragment.append(row);
    }
    gap(start);
    for (let i = start; i < end; i++) {
      const r = rows[n-1-i];
      const row = document.createElement('tr');
      row.setAttribute('aria-rowindex',i+2);
      const source = r.source === 'firebase' ? 'Firebase' : tr(r.source);
      for (const v of [r.packet,r.mission_time.toFixed(1),
          Number.isFinite(r.altitude) ? r.altitude.toFixed(2) : '—',source]) {
        row.insertCell().textContent = v;
      }
      fragment.append(row);
    }
    gap(n-end);
    $('logrows').replaceChildren(fragment);
    $('logTable').setAttribute('aria-rowcount',n+1);
    const first = Math.floor(logTop/rowHeight)+1;
    const visible = Math.max(1, Math.floor((height-rowHeight)/rowHeight));
    $('range').textContent = n ? first+'–'+Math.min(n,first+visible-1)+' / '+n : '0 / 0';
  }
  if (Math.abs(logBox.scrollTop-logTop) > 0.5) logBox.scrollTop = logTop;
}
logBox.onscroll = () => {
  if (page !== 'logs') return;
  logTop = Math.max(0,logBox.scrollTop);
  renderWindow();
};
$('newest').onclick = () => {
  logTop = 0;
  renderWindow(true);
  logBox.focus({preventScroll:true});
};
window.addEventListener('resize', () => renderWindow(true));
function warnings(r){let a=[];for(const k of ['bmp','mpu','dht'])if(r[k+'_status']===false)a.push([k.toUpperCase(),'failed']);if(mode!=='simulation'&&Number.isFinite(r.wifi_rssi)&&r.wifi_rssi<-75)a.push(['Wi-Fi','weak']);if((Number.isFinite(r.total_acceleration)&&r.total_acceleration>35)||(Number.isFinite(r.temperature)&&(r.temperature<-40||r.temperature>85))||(Number.isFinite(r.humidity)&&(r.humidity<0||r.humidity>100)))a.push(['','abnormal']);for(const item of a)if(!activeWarnings.some(x=>x.join()===item.join()))events.unshift({item,time:new Date().toLocaleTimeString(),source:mode});events=events.slice(0,200);activeWarnings=a;renderLogs();}
function renderLogs(){ $('alertbox').toggleAttribute('data-clear',activeWarnings.length===0);const summary=activeWarnings.map(([n,k])=>n+' '+tr(k)).join(' • ')||tr('clear');if($('alertbox').textContent!==summary)$('alertbox').textContent=summary;$('events').textContent='';for(const e of events){const p=document.createElement('p');p.textContent=e.time+' · '+tr(e.source==='simulation'?'simulation':'live')+' · '+e.item[0]+' '+tr(e.item[1]);$('events').append(p)}
  if (logTop > 0) logTop += (rows.length-logLength)*rowHeight;
  logLength = rows.length;
  renderWindow();
}
const metrics=[['flight_state','', 'Flight state','उड़ान स्थिति','उड्डाण स्थिती'],['mission_time','s','Mission time','मिशन समय','मोहिम वेळ'],['packet','','Packet','पैकेट','पॅकेट'],['temperature','°C','Temperature','तापमान','तापमान'],['dht_temperature','°C','DHT temperature','DHT तापमान','DHT तापमान'],['humidity','%','Humidity','आर्द्रता','आर्द्रता'],['pressure','hPa','Pressure','दबाव','दाब'],['altitude','m','Altitude','ऊँचाई','उंची'],['max_altitude','m','Peak altitude','अधिकतम ऊँचाई','कमाल उंची'],['vertical_velocity','m/s','Vertical velocity','ऊर्ध्व गति','उभा वेग'],['total_acceleration','m/s²','Acceleration','त्वरण','त्वरण'],['max_acceleration','m/s²','Peak acceleration','अधिकतम त्वरण','कमाल त्वरण'],['wifi_rssi','dBm','Signal','सिग्नल','सिग्नल']];
const configs=[['altitude','raw_altitude'],['vertical_velocity'],['temperature','dht_temperature'],['pressure'],['humidity'],['accel_x','accel_y','accel_z'],['gyro_x','gyro_y','gyro_z'],['roll','pitch','yaw']];
const labels=[['Altitude','ऊँचाई','उंची'],['Velocity','गति','वेग'],['Temperature','तापमान','तापमान'],['Pressure','दबाव','दाब'],['Humidity','आर्द्रता','आर्द्रता'],['Acceleration','त्वरण','त्वरण'],['Gyroscope','जाइरोस्कोप','जायरोस्कोप'],['Orientation','अभिविन्यास','अभिमुखता']];
const units=['m','m/s','°C','hPa','%','m/s²','°/s','°'];const plot = j => 'var(--plot-'+j+')';
let lang=0,mode='offline',statusKey='offline',noticeKey='',generation=0,timer,controller,history=[],rows=[],recording=false,last=null,fresh=0,simStart=0,peak=0;
const tr=k=>dict[k]?.[lang]??k;
function displayStatus(k){syncControls();statusKey=k;modelStatus();if($('status').textContent!==tr(k))$('status').textContent=tr(k);$('status').className=['cloudLive','live','usbLive'].includes(k)?'live':['simulation','simEnded','simDone'].includes(k)?'sim':'';}
function notice(k=''){noticeKey=k;$('notice').textContent=k?tr(k):'';}
const symbols = {
  overview:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  atmosphere:'M3 8h12a3 3 0 1 0-3-3 M2 12h17a2 2 0 1 1-2 2 M4 16h7a3 3 0 1 1-3 3',
  motion:'M2 12h5l3-9 4 18 3-9h5',
  logs:'M6 3h12v18H6z M9 8h6 M9 12h6 M9 16h4',
  settings:'M4 6h5m4 0h7M4 12h10m4 0h2M4 18h3m4 0h9 M9 4h4v4H9z M14 10h4v4h-4z M7 16h4v4H7z',
  usb:'M12 21V3m-3 3 3-3 3 3M12 17l-6-5V8m6 6 6-5V6M4 8h4m8-2h4',
  simReset:'M3 4v6h6M3 10a9 9 0 1 1 1 7',
  sim:'M6 4l13 8-13 8z',
  cloudButton:'M6 18a4.5 4.5 0 0 1-.3-9A6.5 6.5 0 0 1 18 10a4 4 0 0 1 0 8Z',
  connect:'M9 15l6-6M7 10l-3 3a5 5 0 0 0 7 7l3-3 M17 14l3-3a5 5 0 0 0-7-7l-3 3',
  disconnect:'M5 5h14v14H5z',
  theme:'M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z',
  altitude:'M2 19L10 5l5 9 3-5 5 10z M7 11l3 2 3-2',
  vertical_velocity:'M12 21V3M6 9l6-6 6 6M6 15l6 6 6-6',
  temperature:'M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0M12 10v8',
  humidity:'M12 2C10 6 5 10 5 14a7 7 0 0 0 14 0C19 10 14 6 12 2zM9 15q0 2 2 2',
  orientation:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10',
  health:'M6 6h12v12H6zM3 9h3M3 15h3M18 9h3M18 15h3M9 3v3M15 3v3M9 18v3M15 18v3M10 10h4v4h-4z',
  horizon:'M2 12h20M5 9a8 8 0 0 1 14 0M5 15a8 8 0 0 0 14 0M9 15h6'
};
const icons=Object.entries(symbols).map(([key,path])=>{
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>';
  return '[data-page="'+key+'"],[id="'+key+'"],[data-icon="'+key+'"],h2[data-t="'+key+'"]{--icon:url("data:image/svg+xml,'+encodeURIComponent(svg)+'")}';
});
const iconSheet=document.createElement('style');
iconSheet.textContent=icons.join('\n');
document.head.append(iconSheet);

const highlights=['temperature','dht_temperature','humidity','pressure'];
const missionKeys=['flight_state','mission_time','altitude','vertical_velocity'];
const listMetrics=keys=>keys.map(k=>metricMarkup(metrics.find(m=>m[0]===k))).join('');
function metricMarkup([k,u,...names]){
  return '<div class="metric" data-icon="'+k+'"><span>'+names[lang]+'</span>'+
    '<div class="reading"><strong id="m_'+k+'">—</strong><small>'+u+'</small></div></div>';
}
function instruments(r={}){
  const parts=[['roll',180],['pitch',90],['yaw',180],['humidity',100]];
  $('angles').innerHTML=parts.map(([key,limit])=>{
    const v=r[key],ok=Number.isFinite(v),pct=ok?Math.min(1,Math.abs(v)/limit):0;
    const value=ok?v.toFixed(key==='humidity'?0:1)+(key==='humidity'?'%':'°'):'—';
    const name=key==='humidity'?metrics.find(m=>m[0]===key)[lang+2]:tr(key);
    return '<div class="gauge"><b style="--arc:'+pct*300+'deg">'+value+'</b><span>'+name+'</span></div>';
  }).join('');
  $('axes').innerHTML=['accel','gyro'].map((kind,i)=>{
    const limit=i?500:39.23;
    const unit=i?'°/s':'m/s²';
    return '<div class="scale"><span>'+labels[5+i][lang]+'</span><small>'+unit+'</small></div>'+
      ['x','y','z'].map(k=>{
        const v=r[kind+'_'+k],ok=Number.isFinite(v);
        const pct=ok?Math.min(100,Math.abs(v)*100/limit):0;
        return '<div class="axis"><span>'+k.toUpperCase()+'</span><i><em style="width:'+pct+'%"></em></i><b>'+(ok?v.toFixed(2):'—')+'</b></div>';
      }).join('');
  }).join('');
  $('health').innerHTML=['bmp','mpu','dht'].map((k,i)=>{
    const ok=r[k+'_status'];
    return '<div><span>'+['BMP280','MPU6500','DHT11'][i]+'</span><b class="'+(ok===true?'online':ok===false?'failed':'')+'">'+(ok===true?tr('ok'):ok===false?tr('bad'):'—')+'</b></div>';
  }).join('');

}
// Keep angles continuous when a sensor crosses the ±180° boundary.
let pose = null;
function modelStatus(){
  const missing = last && (last.mpu_status===false ||
    ![last.roll,last.pitch,last.yaw].every(Number.isFinite));
  const source = missing && ['live','cloudLive','usbLive'].includes(statusKey)
    ? tr('noAttitude') : tr(statusKey);
  $('modelSource').textContent=source;
  $('modelSource').dataset.state=statusKey;
  $('modelConnect').hidden=mode==='firebase' && statusKey!=='offline';
}
function attitude(r) {
  const angles = [r.roll,r.pitch,r.yaw];
  if (r.mpu_status===false || !angles.every(Number.isFinite)) return;
  pose=angles.map((a,i)=>{
    if(!pose) return a;
    const delta=a-pose[i];
    return pose[i]+delta-360*Math.round(delta/360);
  });
  const [roll,pitch,yaw]=pose;
  // View looks down the roll axis. The camera stays separate from IMU rotation.
  $('cube').style.transform='rotateY('+yaw+'deg) rotateX('+pitch+'deg) rotateZ('+roll+'deg)';
  $('world').style.transform='rotate('+(-roll)+'deg) translateY('+Math.max(-90,Math.min(90,r.pitch))+'px)';
}
$('modelConnect').onclick=()=>$('cloudButton').click();
Object.assign(dict,{
  missionData:['Flight telemetry','उड़ान डेटा','उड्डाण डेटा'],
  noAttitude:['IMU data unavailable','IMU डेटा उपलब्ध नहीं','IMU डेटा उपलब्ध नाही'],
  gauges:['Attitude & humidity','अभिविन्यास और आर्द्रता','अभिमुखता व आर्द्रता'],
  roll:['Roll','रोल','रोल'],pitch:['Pitch','पिच','पिच'],yaw:['Yaw','यॉ','यॉ'],
  designCredit:['Designed by','डिज़ाइन टीम','डिझाइन टीम'],
  footer:['Estimated attitude • Local or Firebase','अनुमानित अभिविन्यास • स्थानीय या Firebase','अंदाजित अभिमुखता • स्थानिक किंवा Firebase']
});
function build(){ $('metrics').innerHTML=listMetrics(highlights);
$('mission').innerHTML=listMetrics(missionKeys);
$('details').innerHTML=metrics.filter(m=>!highlights.includes(m[0])&&!missionKeys.includes(m[0])).map(metricMarkup).join('');
instruments(last || {});
const cards=configs.map((keys,i)=>`<article><h2>${labels[i][lang]} (${units[i]})</h2><div class="charttools"><button aria-label="${labels[i][lang]} · ${tr('zoom')} +" data-z="${i}">${tr('zoom')} +</button><button aria-label="${labels[i][lang]} · ${tr('zoom')} −" data-out="${i}">−</button><input type="range" min="0" max="100" value="${views[i].offset}" data-offset="${i}" aria-label="${labels[i][lang]} · ${tr('timeLabel')}"><button aria-label="${labels[i][lang]} · ${tr('full')}" data-full="${i}">${tr('full')}</button></div><canvas aria-label="${labels[i][lang]} (${units[i]})" id="c${i}"></canvas><div class="legend">${keys.map((k,j)=>`<span style="color:${plot(j)}">${k}</span>`).join('')}</div></article>`);$('overviewCharts').innerHTML=cards.slice(0,2).join('');$('atmosCharts').innerHTML=cards.slice(2,5).join('');$('motionCharts').innerHTML=cards.slice(5).join('');document.querySelectorAll('[data-z],[data-out],[data-full],[data-offset]').forEach(b=>{if(b.dataset.offset!==undefined)b.oninput=()=>{views[+b.dataset.offset].offset=+b.value;draw()};else b.onclick=()=>{if(b.dataset.full!==undefined){const a=b.closest('article');if(document.fullscreenElement)document.exitFullscreen();else a.requestFullscreen?.().catch(()=>{});}else{const i=+(b.dataset.z??b.dataset.out);views[i].zoom=Math.max(1,Math.min(32,views[i].zoom*(b.dataset.z!==undefined?2:.5)));draw();feedback(labels[i][lang]+' · '+views[i].zoom+'×')}}});}
function show(r){for(const [k] of metrics){const v=r[k];$('m_'+k).textContent=Number.isFinite(v)?(k==='packet'?v:v.toFixed(2)):v==null?'—':tr(v);}instruments(r);attitude(r);}
function draw(){configs.forEach((keys,i)=>{const c=$('c'+i);if(!c||!c.clientWidth)return;const w=c.clientWidth,h=c.clientHeight,d=devicePixelRatio||1;const count=Math.max(2,Math.ceil(history.length/views[i].zoom)),end=Math.max(count,history.length-Math.round((history.length-count)*views[i].offset/100)),visible=history.slice(Math.max(0,end-count),end);c.width=w*d;c.height=h*d;const ctx=c.getContext('2d');ctx.scale(d,d);const vals=visible.flatMap(r=>keys.map(k=>r[k])).filter(Number.isFinite);if(!vals.length)return;let lo=Math.min(...vals),hi=Math.max(...vals);if(lo===hi){lo-=.5;hi+=.5}const pad=(hi-lo)*.1;lo-=pad;hi+=pad;const l=48,b=h-22,right=w-8;ctx.font='12px system-ui';for(let j=0;j<5;j++){const y=8+(b-8)*j/4;ctx.strokeStyle=getComputedStyle(document.documentElement).getPropertyValue('--grid');ctx.beginPath();ctx.moveTo(l,y);ctx.lineTo(right,y);ctx.stroke();ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--muted');ctx.fillText((hi-(hi-lo)*j/4).toFixed(1),0,y+3)}const t0=visible[0].mission_time,t1=visible.at(-1).mission_time;keys.forEach((k,j)=>{ctx.beginPath();ctx.strokeStyle=getComputedStyle(c).getPropertyValue("--plot-"+j).trim();ctx.lineWidth=2;let active=false;for(const r of visible){if(!Number.isFinite(r[k])){active=false;continue}const x=l+(right-l)*(r.mission_time-t0)/Math.max(1,t1-t0),y=b-(b-8)*(r[k]-lo)/(hi-lo);if(active)ctx.lineTo(x,y);else ctx.moveTo(x,y);active=true}ctx.stroke()});ctx.fillText(t0.toFixed(0)+'s',l,h-4);ctx.textAlign='right';ctx.fillText(t1.toFixed(0)+'s',right,h-4)});}
function accept(r){if(last&&r.packet===last.packet&&r.mission_time===last.mission_time)return;if(last&&r.mission_time<last.mission_time)history=[];last=r;fresh=Date.now();history.push(r);if(history.length>3600)history.shift();if(recording){rows.push({...r,source:mode,received_at:new Date().toISOString()});$('count').textContent='● '+rows.length;}show(r);warnings(r);draw();}
Object.assign(dict,{
  usb:['USB serial','USB सीरियल','USB सीरियल'],
  usbLive:['USB • Live','USB • लाइव','USB • थेट'],
  usbWaiting:['USB • Waiting for readings','USB • रीडिंग की प्रतीक्षा','USB • डेटाची प्रतीक्षा'],
  usbStale:['USB • Data paused','USB • डेटा रुका है','USB • डेटा थांबला'],
  usbSupport:['Use desktop Chrome or Edge on HTTPS or localhost for USB.','USB के लिए कंप्यूटर पर Chrome या Edge में HTTPS या localhost खोलें।','USB साठी संगणकावर Chrome किंवा Edge मध्ये HTTPS किंवा localhost उघडा.'],
  usbError:['USB unavailable. Close Serial Monitor, check the data cable and reconnect.','सीरियल मॉनिटर बंद करें, डेटा केबल जाँचें और USB फिर जोड़ें।','सीरियल मॉनिटर बंद करा, डेटा केबल तपासा आणि USB पुन्हा जोडा.'],
  usbHint:['Keep the board still during startup. Waiting for ESP32 JSON at 115200 baud.','बोर्ड स्थिर रखें। 115200 बॉड पर ESP32 JSON की प्रतीक्षा है।','बोर्ड स्थिर ठेवा. 115200 बॉडवर ESP32 JSON ची प्रतीक्षा आहे.'],
  simReset:['Reset','रीसेट','रीसेट'],
  simReady:['Simulation • Ready','सिमुलेशन • तैयार','अनुकरण • तयार'],
  simStart:['Start simulation','सिमुलेशन शुरू करें','अनुकरण सुरू करा'],
  simStop:['Stop simulation','सिमुलेशन रोकें','अनुकरण थांबवा'],
  simEnded:['Simulation • Stopped','सिमुलेशन • रुका','अनुकरण • थांबले'],
  simDone:['Simulation • Complete','सिमुलेशन • पूरा हुआ','अनुकरण • पूर्ण']
});
let cable=null, closing=Promise.resolve();
function syncControls(){
  const running=mode==='simulation';
  $('sim').textContent=tr(running?'simStop':'simStart');
  $('sim').disabled=mode==='simEnded';
  $('simReset').disabled=!running&&mode!=='simEnded';
  $('sim').dataset.running=String(running);
  $('usb').dataset.active=String(mode==='usb');
}
$('simReset').onclick=()=>{
  if(mode!=='simulation'&&mode!=='simEnded')return;
  peak=simStart=0;
  views.forEach(view=>{view.zoom=1;view.offset=0});
  reset('simReady');
  // Display zeros without recording a fake telemetry packet.
  last={flight_state:'READY',mission_time:0,packet:0,max_altitude:0,
        total_acceleration:0,max_acceleration:0};
  for(const key of configs.flat())last[key]=0;
  show(last);
  draw();
  displayStatus('simReady');
  feedback(tr('simReady'));
  $('sim').focus({preventScroll:true});
};
function finishSimulation(key){
  const moveFocus=document.activeElement===$('sim');
  clearTimeout(timer);
  generation++;
  mode='simEnded';
  displayStatus(key);
  feedback(tr(key));
  if(moveFocus)$('simReset').focus({preventScroll:true});
}
function releaseCable(){
  const session=cable;
  if(!session)return;
  cable=null;
  if(session.reader)session.reader.cancel().catch(()=>{});
  closing=session.done;
}
async function readCable(session,g){
  const port=session.port;
  let opened=false;
  try{
    await closing;
    if(g!==generation)return;
    await port.open({baudRate:115200});
    opened=true;
    if(g!==generation)return;
    const reader=session.reader=port.readable.getReader();
    const decoder=new TextDecoder();
    let buffer='';
    while(g===generation){
      const {value,done}=await reader.read();
      if(done||g!==generation)break;
      const lines=(buffer+decoder.decode(value,{stream:true})).split('\n');
      buffer=lines.pop();
      if(buffer.length>8192)buffer='';
      for(const line of lines){
        if(line.length>8192||!line.trimStart().startsWith('{'))continue;
        let sample;
        try{sample=JSON.parse(line)}catch{continue}
        if(!Number.isFinite(sample.packet)||!Number.isFinite(sample.mission_time))continue;
        if(last&&last.packet===sample.packet&&last.mission_time===sample.mission_time)continue;
        accept(sample);
        displayStatus('usbLive');
        notice();
        clearTimeout(timer);
        timer=setTimeout(()=>{if(g===generation)displayStatus('usbStale')},4000);
      }
    }
  }catch(error){
    if(g===generation)console.warn('USB serial',error.name);
  }finally{
    session.reader?.releaseLock();
    session.reader=null;
    if(opened)try{await port.close()}catch{}
    if(g===generation){
      cable=null;
      clearTimeout(timer);
      mode='offline';
      displayStatus('offline');
      notice('usbError');
    }
  }
}
$('usb').onclick=async()=>{
  if(!navigator.serial?.requestPort){notice('usbSupport');return}
  if(mode==='usb'){feedback(tr(statusKey));return}
  const current=generation;
  let port;
  try{port=await navigator.serial.requestPort()}
  catch(error){
    if(current===generation&&error.name!=='NotFoundError')notice('usbError');
    return;
  }
  if(current!==generation)return;
  const g=reset('usb');
  displayStatus('usbWaiting');
  notice('usbHint');
  cable={port};
  cable.done=readCable(cable,g);
};
window.addEventListener('pagehide',()=>{if(cable)$('disconnect').onclick()});

function reset(next){releaseCable();pose=null;generation++;clearTimeout(timer);controller?.abort();mode=next;activeWarnings=[];renderLogs();history=[];last=null;fresh=0;build();$('cube').style.transform='';$('world').style.transform='';notice();return generation;}
async function poll(g,url){controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),3000);try{const res=await fetch(url,{cache:'no-store',signal:controller.signal});if(!res.ok)throw Error();const r=await res.json();if(g!==generation)return;if(!Number.isFinite(r.packet)||!Number.isFinite(r.mission_time))throw Error();accept(r);displayStatus(Date.now()-fresh<3500?'live':'stale');notice();}catch(e){if(g===generation){displayStatus('offline');notice('error');}}finally{clearTimeout(timeout);if(g===generation&&(statusKey!=='offline'||$('retry').checked))timer=setTimeout(()=>poll(g,url),1000);}}
$('connect').onclick=()=>{let u;try{u=new URL($('endpoint').value);if(!['http:','https:'].includes(u.protocol))throw Error();}catch{notice('invalid');return}const g=reset('live');displayStatus('connecting');if(location.protocol==='https:'&&u.protocol==='http:'){displayStatus('offline');notice('mixed');return}poll(g,u.href);};
$('disconnect').onclick=()=>{reset('offline');displayStatus('offline');feedback(tr('offline'));};
function simulate(g){if(g!==generation)return;const t=Math.min((Date.now()-simStart)/1000,profile.duration),phase=t,ascent=profile.duration-profile.height/profile.speed,alt=phase<ascent?phase*profile.height/ascent:Math.max(0,profile.height-(phase-ascent)*profile.speed),v=phase<ascent?profile.height/ascent:phase<profile.duration?-profile.speed:0;peak=Math.max(peak,alt);const ax=Math.sin(t)*.8,ay=Math.cos(t*.7)*.6,az=9.81+Math.sin(t*2)*.3;accept({packet:Math.floor(t),mission_time:t,flight_state:phase<ascent?'ASCENDING':phase<profile.duration?'DESCENDING':'LANDED',temperature:27-alt*.0065,dht_temperature:26-alt*.0065,humidity:61+Math.sin(t/8)*3,pressure:943.74*Math.pow(1-alt/44330,1/.1903),raw_altitude:alt+Math.sin(t*3)*.4,altitude:alt,max_altitude:peak,vertical_velocity:v,accel_x:ax,accel_y:ay,accel_z:az,total_acceleration:Math.hypot(ax,ay,az),max_acceleration:10.5,gyro_x:Math.cos(t)*10,gyro_y:Math.sin(t)*8,gyro_z:5,roll:Math.sin(t)*20,pitch:Math.cos(t*.7)*12,yaw:(t*5)%360,bmp_status:true,mpu_status:true,dht_status:true,wifi_connected:false,wifi_rssi:null,ip_address:'SIMULATION'});if(t<profile.duration)timer=setTimeout(()=>simulate(g),1000);else finishSimulation('simDone');}
$('sim').onclick=()=>{if(mode==='simEnded')return;if(mode==='simulation'){finishSimulation('simEnded');return}profile={height:+$('height').value,speed:+$('speed').value,duration:+$('duration').value};if(!['height','speed','duration'].every(k=>$(k).checkValidity())||!Object.values(profile).every(v=>Number.isFinite(v)&&v>0)||profile.duration<=profile.height/profile.speed){notice('simHelp');navigate('settings');return}const g=reset('simulation');displayStatus('simulation');simStart=Date.now();peak=0;simulate(g);feedback(tr('simulation'));};
$('record').onclick=()=>{recording=true;$('count').textContent='● '+rows.length;$('record').disabled=true;$('stop').disabled=false;$('stop').focus({preventScroll:true});feedback(tr('started'));};$('stop').onclick=()=>{recording=false;$('count').textContent=rows.length;$('record').disabled=false;$('stop').disabled=true;$('record').focus({preventScroll:true});feedback(tr('stopped'));};$('csv').onclick=()=>{if(!rows.length)return feedback(tr('empty'));feedback(tr('exported'));const keys=[...new Set(rows.flatMap(Object.keys))],esc=v=>'"'+String(v??'').replaceAll('"','""')+'"';const csv=[keys.join(','),...rows.map(r=>keys.map(k=>esc(r[k])).join(','))].join('\r\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));const a=document.createElement('a');a.href=url;a.download='MiniSat_telemetry.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
$('lang').onchange=()=>{lang=['en','hi','mr'].indexOf($('lang').value);document.documentElement.lang=$('lang').value;document.querySelectorAll('[data-t]').forEach(e=>e.textContent=tr(e.dataset.t));build();nav();displayStatus(statusKey);notice(noticeKey);if(last)show(last);renderLogs();draw();};window.addEventListener('resize',draw);$('stop').disabled=true;build();nav();displayStatus('offline');

// Six equal square faces. The parent still receives the telemetry rotation.
const faces = [
  ['front','Y',0], ['right','Y',90], ['back','Y',180], ['left','Y',-90],
  ['top','X',90], ['bottom','X',-90]
];
for (const [name,axis,degrees] of faces) {
  const face=document.createElement('span');
  face.className='satFace '+name;
  face.style.transform='rotate'+axis+'('+degrees+'deg) translateZ(var(--half))';
  face.innerHTML='<span class="cells"></span><span class="rail"></span>'+
    (axis==='X'?'':'<span class="idPlate">CS-01</span>');
  $('cube').append(face);
}
// Instrument details share the same local coordinate system as the six panels.
function part(parent, name, transform) {
  const node=document.createElement('span');
  node.className=name;
  node.style.transform=transform;
  parent.append(node);
  return node;
}
const body3D=$('cube');
const deck=part(body3D,'deck','rotateX(90deg) translateZ(var(--half))');
function cylinder(parent, diameter, depth, extra, steps=20){
  const barrel=part(parent,'barrel '+extra,'');
  barrel.style.setProperty('--diameter',diameter+'cqi');
  barrel.style.setProperty('--depth',depth+'cqi');
  const width=diameter*Math.tan(Math.PI/steps)+.08;
  for(let i=0;i<steps;i++){
    const edge=part(barrel,'edge','rotateZ('+i*360/steps+'deg) translateY('+(-diameter/2)+'cqi) translateZ('+depth/2+'cqi) rotateX(90deg)');
    edge.style.width=width+'cqi';
    edge.style.filter='brightness('+(.74+.42*Math.cos((i*360/steps+45)*Math.PI/180))+')';
  }
  part(barrel,'lid','translateZ(var(--depth))');
  return barrel;
}
for(const sign of [-1,1]){
  const stem=cylinder(deck,1.05,10,'antenna',8);
  stem.style.transform='translate3d('+sign*13+'cqi,-13cqi,0) rotateY('+sign*16+'deg)';
  const base=cylinder(deck,3.5,2.2,'socket',12);
  base.style.transform='translate3d('+sign*13+'cqi,-13cqi,0)';
  const tip=cylinder(stem,1.45,1.8,'tip',8);
  tip.style.transform='translateZ(10cqi)';
}
for(const [axis,orientation] of [['X','rotateY(90deg)'],['Y','rotateX(-90deg)'],['Z','rotateZ(0deg)']]){
  const hoop=part(body3D,'hoop hoop'+axis,orientation);
  part(hoop,'guideDot','');
}
Object.assign(dict,{
  orbitHelp:['Drag or use arrow keys to rotate the view','दृश्य घुमाने के लिए खींचें या तीर कुंजियाँ दबाएँ','दृश्य फिरवण्यासाठी ड्रॅग करा किंवा बाण कळा वापरा'],
  guides:['Guides','गाइड','मार्गदर्शक'],
  homeView:['Reset view','दृश्य रीसेट करें','दृश्य रीसेट करा'],
  closer:['Zoom in','ज़ूम इन','जवळ आणा'],
  farther:['Zoom out','ज़ूम आउट','दूर करा']
});
const stage=$('stage'), camera=$('camera');
let azimuth=-32, elevation=-21, magnification=100, pointer=null, guides=true;
function updateCamera(){
  elevation=Math.min(89,Math.max(-89,elevation));
  magnification=Math.min(130,Math.max(65,magnification));
  const factor=magnification/100;
  camera.style.transform='scale3d('+[factor,factor,factor].join(',')+') rotateX('+elevation+'deg) rotateY('+azimuth+'deg)';
  $('zoomValue').textContent=magnification+'%';
  $('near').disabled=magnification===130;
  $('far').disabled=magnification===65;
}
function homeCamera(){
  azimuth=-32;elevation=-21;magnification=100;
  updateCamera();
}
$('homeCamera').onclick=homeCamera;
$('near').onclick=()=>{magnification+=10;updateCamera()};
$('far').onclick=()=>{magnification-=10;updateCamera()};
$('guides').onclick=()=>{
  guides=!guides;
  $('guides').setAttribute('aria-pressed',String(guides));
  stage.classList.toggle('noGuides',!guides);
};
stage.onpointerdown=e=>{
  if(e.button!==0||pointer)return;
  stage.setPointerCapture(e.pointerId);
  pointer={id:e.pointerId,x:e.clientX,y:e.clientY,azimuth,elevation};
  stage.classList.add('grabbing');
};
stage.onpointermove=e=>{
  if(pointer?.id!==e.pointerId)return;
  azimuth=pointer.azimuth+(e.clientX-pointer.x)*.55;
  elevation=pointer.elevation-(e.clientY-pointer.y)*.55;
  updateCamera();
};
stage.onlostpointercapture=stage.onpointercancel=stage.onpointerup=e=>{
  if(pointer?.id===e.pointerId){pointer=null;stage.classList.remove('grabbing')}
};
stage.ondblclick=homeCamera;
stage.onkeydown=e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  const step=e.shiftKey?20:5;
  switch(e.key){
    case 'ArrowLeft':azimuth-=step;break;
    case 'ArrowRight':azimuth+=step;break;
    case 'ArrowUp':elevation+=step;break;
    case 'ArrowDown':elevation-=step;break;
    case '+':case '=':magnification+=10;break;
    case '-':magnification-=10;break;
    case 'Home':homeCamera();break;
    default:return;
  }
  e.preventDefault();
  updateCamera();
};
updateCamera();

$('theme').onclick=()=>{const light=document.documentElement.classList.toggle('light');feedback(tr(light?'lightMode':'darkMode'));draw()};document.addEventListener('fullscreenchange',draw);

Object.assign(dict,{
  skip:['Skip to content','सामग्री पर जाएँ','मुख्य भागाकडे जा'],
  started:['Recording started','रिकॉर्डिंग शुरू हुई','नोंद सुरू झाली'],
  stopped:['Recording stopped','रिकॉर्डिंग बंद हुई','नोंद थांबली'],
  empty:['Record readings before exporting','पहले डेटा रिकॉर्ड करें','आधी डेटा नोंदवा'],
  exported:['CSV download requested','CSV डाउनलोड शुरू','CSV डाउनलोड सुरू'],
  lightMode:['Light theme','लाइट थीम','फिकट थीम'],
  darkMode:['Dark theme','डार्क थीम','गडद थीम'],
  account:['Dashboard email','डैशबोर्ड ईमेल','डॅशबोर्ड ईमेल'],
  pass:['Dashboard password','डैशबोर्ड पासवर्ड','डॅशबोर्ड संकेतशब्द'],
  signin:['Connect to Firebase','Firebase से जुड़ें','Firebase शी जोडा'],
  secure:['Use HTTPS or localhost for sign-in','लॉगिन के लिए HTTPS या localhost खोलें','लॉगिनसाठी HTTPS किंवा localhost उघडा'],
  denied:['Check dashboard login and read permission','लॉगिन और पढ़ने की अनुमति जाँचें','लॉगिन व वाचन परवानगी तपासा'],
  waiting:['Waiting for ESP32 data','ESP32 डेटा की प्रतीक्षा','ESP32 डेटाची प्रतीक्षा'],
  cloudLive:['Firebase • Live','Firebase • लाइव','Firebase • थेट'],
  network:['Network error','नेटवर्क त्रुटि','नेटवर्क त्रुटी']
});
const firebaseConfig = {
  apiKey: "AIzaSyBa5NLDKleM2tgVKjSgnG5PV9aaV6oKS7w",
  authDomain: "cansat-mission-control.firebaseapp.com",
  databaseURL: "https://cansat-mission-control-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "cansat-mission-control",
  storageBucket: "cansat-mission-control.firebasestorage.app",
  messagingSenderId: "945448279348",
  appId: "1:945448279348:web:ce1e4ec3e0e7983a909961"
};
const safeOrigin=location.protocol==='https:' ||
 (location.protocol==='http:' && ['localhost','127.0.0.1','[::1]'].includes(location.hostname));
$('cloudButton').onclick=()=>{navigate('settings');$('cloudForm').scrollIntoView();if(safeOrigin)$('account').focus({preventScroll:true});};
if(!safeOrigin){
  $('cloudFields').disabled=true;
  $('secureHint').hidden=false;
}
async function requestJSON(url,options,g){
  if(g!==generation) throw Error();
  const current=controller=new AbortController();
  const timeout=setTimeout(()=>current.abort(),8500);
  try{
    const res=await fetch(url,{...options,cache:'no-store',referrerPolicy:'no-referrer',signal:current.signal});
    if(!res.ok)throw Error(res.status>=400&&res.status<500?'denied':'network');
    const value=await res.json();
    if(g!==generation)throw Error();
    return value;
  }finally{clearTimeout(timeout)}
}
async function cloudPoll(g,session){
  if(g!==generation)return;
  try{
    if(Date.now()>session.renew){
      const tokens=await requestJSON('https://securetoken.googleapis.com/v1/token?key='+firebaseConfig.apiKey,{
        method:'POST',body:new URLSearchParams({grant_type:'refresh_token',refresh_token:session.refresh})
      },g);
      session={token:tokens.id_token,refresh:tokens.refresh_token,renew:Date.now()+3000000};
    }
    const r=await requestJSON(firebaseConfig.databaseURL+'/cansat/telemetry.json?auth='+encodeURIComponent(session.token),{},g);
    if(g!==generation)return;
    notice();
    if(!r||!Number.isFinite(r.packet)||!Number.isFinite(r.mission_time)){
      displayStatus('waiting');
    }else{
      accept(r);
      const age=Date.now()-r.updatedAt;
      displayStatus(Number.isFinite(age)&&age<10000&&age>=-10000&&Date.now()-fresh<10000?'cloudLive':'stale');
    }
  }catch(e){
    if(g!==generation)return;
    displayStatus('offline');
    notice(e.message==='denied'?'denied':'network');
    if(e.message==='denied'||!$('retry').checked)return;
  }
  timer=setTimeout(()=>cloudPoll(g,session),statusKey==='offline'?5000:1000);
}
$('cloudForm').onsubmit=async e=>{
  e.preventDefault();
  if(!safeOrigin)return;
  const g=reset('firebase');
  displayStatus('connecting');
  const body=JSON.stringify({email:$('account').value.trim(),password:$('pass').value,returnSecureToken:true});
  $('pass').value='';
  try{
    const result=await requestJSON('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key='+firebaseConfig.apiKey,{
      method:'POST',headers:{'Content-Type':'application/json'},body
    },g);
    if(g!==generation)return;
    navigate('overview');
    cloudPoll(g,{token:result.idToken,refresh:result.refreshToken,renew:Date.now()+3000000});
  }catch(err){
    if(g!==generation)return;
    displayStatus('offline');
    notice(err.message==='denied'?'denied':'network');
    $('notice').scrollIntoView({block:'center'});
  }
};
$('lang').onchange();
function clock(){ $('utc').textContent=new Date().toISOString().slice(11,19)+' UTC'; }
clock();
setInterval(clock,1000);
restoring = false;
})();