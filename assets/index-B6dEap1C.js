import{t as e}from"./lib-CJ49SHXf.js";var t=`dnd-cinematic`;document.querySelector(`#app`).innerHTML=`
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
      DND CINEMATIC SYSTEM • VERSION 0.4
    </footer>
  </main>
`;var n=document.querySelector(`#video`),r=document.querySelector(`#placeholder`),i=document.querySelector(`#status`),a=document.querySelector(`#file`),o=document.querySelector(`#videoUrl`),s=document.querySelector(`.upload`),c=document.querySelector(`.url-box`),l=document.querySelector(`.buttons`),u=null,d=null;function f(e){n.src=e,n.load(),r.style.display=`none`,n.style.display=`block`,i.textContent=`Video loaded successfully`}async function p(t){try{let n=new URL(`./cinematic.html`,window.location.href);n.searchParams.set(`video`,t),await e.modal.open({url:n.toString(),fullScreen:!0,hideBackdrop:!0,hidePaper:!0}),console.log(`Fullscreen cinematic opened`)}catch(e){console.error(`Cannot open cinematic:`,e),i.textContent=`Cannot open fullscreen cinematic`}}async function m(n){try{await e.broadcast.sendMessage(t,n,{destination:`ALL`})}catch(e){console.error(`Broadcast error:`,e),i.textContent=`Could not send command`}}a.addEventListener(`change`,e=>{let t=e.target.files[0];t&&(t.type.startsWith(`video/`)?(d=null,f(URL.createObjectURL(t)),i.textContent=`Local video only - not shared with players`):i.textContent=`Please select a video file`)}),document.querySelector(`#loadUrl`).addEventListener(`click`,async()=>{let e=o.value.trim();if(!e)i.textContent=`Please enter a video URL`;else try{let t=new URL(e);if(![`http:`,`https:`].includes(t.protocol)){i.textContent=`Please use an HTTP or HTTPS URL`;return}d=e,f(e),await p(e),await m({action:`LOAD`,url:e}),i.textContent=`Video sent to the room`}catch(e){console.error(e),i.textContent=`Invalid video URL or cannot open cinematic`}}),document.querySelector(`#play`).addEventListener(`click`,async()=>{try{await n.play(),d?(await m({action:`PLAY`,time:n.currentTime}),i.textContent=`Playing for everyone`):i.textContent=`Playing locally only`}catch{i.textContent=`Cannot play video. Check the video source.`}}),document.querySelector(`#pause`).addEventListener(`click`,async()=>{n.pause(),d?(await m({action:`PAUSE`,time:n.currentTime}),i.textContent=`Paused for everyone`):i.textContent=`Paused locally`}),document.querySelector(`#stop`).addEventListener(`click`,async()=>{n.pause(),n.currentTime=0,d?(await m({action:`STOP`}),i.textContent=`Stopped for everyone`):i.textContent=`Stopped locally`}),e.onReady(async()=>{try{u=await e.player.getRole(),console.log(`Connected as:`,u),u===`PLAYER`?(s.style.display=`none`,c.style.display=`none`,l.style.display=`none`,n.controls=!1,i.textContent=`Waiting for Dungeon Master...`):i.textContent=`Connected as Dungeon Master`,e.broadcast.onMessage(t,async e=>{if(console.log(`RECEIVED MESSAGE:`,e.data),u!==`PLAYER`)return;let t=e.data;if(t&&typeof t==`object`)try{if(t.action===`LOAD`){if(typeof t.url!=`string`)return;let e=new URL(t.url);if(![`http:`,`https:`].includes(e.protocol))return;d=t.url,f(t.url),await p(t.url),i.textContent=`Video received from DM`}if(t.action===`PLAY`){if(!n.src)return;Number.isFinite(t.time)&&(n.currentTime=t.time),await n.play(),i.textContent=`DM is playing the cinematic`}t.action===`PAUSE`&&(n.pause(),Number.isFinite(t.time)&&(n.currentTime=t.time),i.textContent=`DM paused the cinematic`),t.action===`STOP`&&(n.pause(),n.currentTime=0,i.textContent=`DM stopped the cinematic`)}catch(e){console.error(`Video command error:`,e),i.textContent=`Could not play video. Check the video URL.`}})}catch(e){console.error(`Owlbear connection error:`,e),i.textContent=`Owlbear connection failed`}});