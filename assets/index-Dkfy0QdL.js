import{t as e}from"./lib-CJ49SHXf.js";var t=`dnd-cinematic`,n=`dnd-cinematic`,r=2500,i=`dnd-cinematic`;document.querySelector(`#app`).innerHTML=`
  <main class="studio">
    <header>
      <div class="logo">✦ DND CINEMATIC ✦</div>
      <h1>THE CUTSCENE STUDIO</h1>
      <p>Dungeon Master Control Panel</p>
    </header>

    <section class="screen">
      <video id="video" controls playsinline></video>
      <div id="placeholder">
        <div class="symbol">⚔</div>
        <h2>THE STORY BEGINS</h2>
        <p>Select a cinematic video to begin</p>
      </div>
    </section>

    <section class="controls">
      <h2>VIDEO LIBRARY</h2>

      <label class="upload">
        ✦ UPLOAD MP4 VIDEO
        <input id="file" type="file"
          accept="video/mp4,video/webm,video/ogg">
      </label>

      <div class="url-box">
        <input id="videoUrl" type="url"
          placeholder="Paste direct video URL...">
        <button id="loadUrl">LOAD</button>
      </div>

      <div class="buttons">
        <button id="play">▶ PLAY</button>
        <button id="pause">Ⅱ PAUSE</button>
        <button id="stop">■ STOP</button>
      </div>

      <p id="status">Connecting to Owlbear Rodeo...</p>
      <p>Tip: Select a character token and use PLAY CUTSCENE.</p>
    </section>

    <footer>
      DND CINEMATIC SYSTEM • VERSION 1.1
    </footer>
  </main>
`;var a=document.querySelector(`#video`),o=document.querySelector(`#placeholder`),s=document.querySelector(`#status`),c=document.querySelector(`#file`),l=document.querySelector(`#videoUrl`),u=document.querySelector(`.upload`),d=document.querySelector(`.url-box`),f=document.querySelector(`.buttons`),p=null,m=null,h=!1;function g(e){a.src=e,a.load(),o.style.display=`none`,a.style.display=`block`}function _(e,t){console.error(e,t),s.textContent=e+`: `+(t?.message||`Unknown error`)}async function v(t,r=!1,i=0,a=0){try{let o=new URL(`./cinematic.html`,window.location.href);return o.searchParams.set(`video`,t),o.searchParams.set(`autoplay`,r?`1`:`0`),o.searchParams.set(`time`,String(i)),o.searchParams.set(`startAt`,String(a)),await e.modal.open({id:n,url:o.toString(),fullScreen:!0,hideBackdrop:!0,hidePaper:!0}),h=!0,!0}catch(e){return _(`CINEMATIC ERROR`,e),!1}}async function y(){try{await e.modal.close(n)}catch(e){console.error(`Could not close cinematic:`,e)}h=!1}async function b(n){try{await e.broadcast.sendMessage(t,n,{destination:`ALL`})}catch(e){_(`Broadcast error`,e)}}async function x(){if(!m){s.textContent=`Please LOAD a video URL first`;return}let e=a.currentTime,t=Date.now()+r;await v(m,!0,e,t)&&(await b({action:`PLAY`,time:e,startAt:t}),s.textContent=`Cinematic PLAY command sent!`)}c.addEventListener(`change`,e=>{let t=e.target.files[0];t&&(t.type.startsWith(`video/`)?(m=null,h=!1,g(URL.createObjectURL(t)),s.textContent=`Local video only - not shared with players`):s.textContent=`Please select a video file`)}),document.querySelector(`#loadUrl`).addEventListener(`click`,async()=>{let e=l.value.trim();if(!e)s.textContent=`Please enter a video URL`;else try{let t=new URL(e);if(![`http:`,`https:`].includes(t.protocol)){s.textContent=`Please use an HTTP or HTTPS URL`;return}m=t.toString(),h=!1,g(m),await b({action:`LOAD`,url:m}),s.textContent=`Video loaded! Select a token or press PLAY.`}catch(e){_(`Load URL error`,e)}}),document.querySelector(`#play`).addEventListener(`click`,x),document.querySelector(`#pause`).addEventListener(`click`,async()=>{a.pause(),m?(await b({action:`PAUSE`,time:a.currentTime}),s.textContent=`PAUSE command sent`):s.textContent=`Paused locally`}),document.querySelector(`#stop`).addEventListener(`click`,async()=>{a.pause(),a.currentTime=0,m?(await b({action:`STOP`}),s.textContent=`STOP command sent`):s.textContent=`Stopped locally`}),e.onReady(async()=>{try{await e.action.setWidth(1e3),await e.action.setHeight(750),p=await e.player.getRole(),console.log(`Connected as:`,p),p===`PLAYER`?(u.style.display=`none`,d.style.display=`none`,f.style.display=`none`,a.controls=!1,s.textContent=`Waiting for Dungeon Master...`):(s.textContent=`Connected as Dungeon Master`,await e.contextMenu.create({id:`${i}/play-cutscene`,icons:[{icon:`https://krlhtop.github.io/dnd-cinematic/favicon.svg`,label:`PLAY CUTSCENE`,filter:{every:[{key:`layer`,value:`CHARACTER`}]}}],onClick:async()=>{await x()}}),console.log(`Cinematic Token menu registered`)),e.broadcast.onMessage(t,async e=>{let t=e.data;if(t&&typeof t==`object`){if(t.action===`ENDED`)await y(),s.textContent=`Cinematic finished`;else if(p===`PLAYER`)try{if(t.action===`LOAD`){if(typeof t.url!=`string`)return;let e=new URL(t.url);if(![`http:`,`https:`].includes(e.protocol))return;m=e.toString(),h=!1,s.textContent=`Video ready - Waiting for DM to press PLAY`}if(t.action===`PLAY`){if(!m||!h&&!await v(m,!0,Number.isFinite(t.time)?t.time:0,Number.isFinite(t.startAt)?t.startAt:Date.now()))return;s.textContent=`DM is playing the cinematic`}t.action===`PAUSE`&&(s.textContent=`DM paused the cinematic`),t.action===`STOP`&&(s.textContent=`DM stopped the cinematic`,h=!1)}catch(e){_(`Video command error`,e)}}})}catch(e){_(`Owlbear connection error`,e)}});