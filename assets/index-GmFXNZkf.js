import{t as e}from"./lib-CJ49SHXf.js";var t=`dnd-cinematic`,n=`dnd-cinematic`;document.querySelector(`#app`).innerHTML=`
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
    </section>

    <footer>
      DND CINEMATIC SYSTEM • VERSION 0.9
    </footer>
  </main>
`;var r=document.querySelector(`#video`),i=document.querySelector(`#placeholder`),a=document.querySelector(`#status`),o=document.querySelector(`#file`),s=document.querySelector(`#videoUrl`),c=document.querySelector(`.upload`),l=document.querySelector(`.url-box`),u=document.querySelector(`.buttons`),d=null,f=null,p=!1;function m(e){r.src=e,r.load(),i.style.display=`none`,r.style.display=`block`}function h(e,t){console.error(e,t),a.textContent=e+`: `+(t?.message||`Unknown error`)}async function g(t,r=!1,i=0){try{let a=new URL(`./cinematic.html`,window.location.href);return a.searchParams.set(`video`,t),a.searchParams.set(`autoplay`,r?`1`:`0`),a.searchParams.set(`time`,String(i)),await e.modal.open({id:n,url:a.toString(),fullScreen:!0,hideBackdrop:!0,hidePaper:!0}),p=!0,!0}catch(e){return h(`CINEMATIC ERROR`,e),!1}}async function _(){try{await e.modal.close(n)}catch(e){console.error(`Could not close cinematic:`,e)}p=!1}async function v(n){try{await e.broadcast.sendMessage(t,n,{destination:`ALL`})}catch(e){h(`Broadcast error`,e)}}o.addEventListener(`change`,e=>{let t=e.target.files[0];t&&(t.type.startsWith(`video/`)?(f=null,p=!1,m(URL.createObjectURL(t)),a.textContent=`Local video only - not shared with players`):a.textContent=`Please select a video file`)}),document.querySelector(`#loadUrl`).addEventListener(`click`,async()=>{let e=s.value.trim();if(!e)a.textContent=`Please enter a video URL`;else try{let t=new URL(e);if(![`http:`,`https:`].includes(t.protocol)){a.textContent=`Please use an HTTP or HTTPS URL`;return}f=t.toString(),p=!1,m(f),await v({action:`LOAD`,url:f}),a.textContent=`Video loaded! Press PLAY when ready.`}catch(e){h(`Load URL error`,e)}}),document.querySelector(`#play`).addEventListener(`click`,async()=>{if(!f){try{await r.play(),a.textContent=`Playing locally only`}catch(e){h(`Play error`,e)}return}let e=r.currentTime;await g(f,!0,e)&&(await v({action:`PLAY`,time:e}),a.textContent=`PLAY command sent to everyone`)}),document.querySelector(`#pause`).addEventListener(`click`,async()=>{r.pause(),f?(await v({action:`PAUSE`,time:r.currentTime}),a.textContent=`PAUSE command sent`):a.textContent=`Paused locally`}),document.querySelector(`#stop`).addEventListener(`click`,async()=>{r.pause(),r.currentTime=0,f?(await v({action:`STOP`}),a.textContent=`STOP command sent`):a.textContent=`Stopped locally`}),e.onReady(async()=>{try{await e.action.setWidth(1e3),await e.action.setHeight(750),d=await e.player.getRole(),console.log(`Connected as:`,d),d===`PLAYER`?(c.style.display=`none`,l.style.display=`none`,u.style.display=`none`,r.controls=!1,a.textContent=`Waiting for Dungeon Master...`):a.textContent=`Connected as Dungeon Master`,e.broadcast.onMessage(t,async e=>{let t=e.data;if(t&&typeof t==`object`){if(t.action===`ENDED`)await _(),a.textContent=`Cinematic finished`;else if(d===`PLAYER`)try{if(t.action===`LOAD`){if(typeof t.url!=`string`)return;let e=new URL(t.url);if(![`http:`,`https:`].includes(e.protocol))return;f=e.toString(),p=!1,a.textContent=`Video ready - Waiting for DM to press PLAY`}if(t.action===`PLAY`){if(!f||!p&&!await g(f,!0,Number.isFinite(t.time)?t.time:0))return;a.textContent=`DM is playing the cinematic`}t.action===`PAUSE`&&(a.textContent=`DM paused the cinematic`),t.action===`STOP`&&(a.textContent=`DM stopped the cinematic`,p=!1)}catch(e){h(`Video command error`,e)}}})}catch(e){h(`Owlbear connection error`,e)}});