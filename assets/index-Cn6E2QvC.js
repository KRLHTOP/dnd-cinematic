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
      DND CINEMATIC SYSTEM • VERSION 0.4
    </footer>
  </main>
`;var r=document.querySelector(`#video`),i=document.querySelector(`#placeholder`),a=document.querySelector(`#status`),o=document.querySelector(`#file`),s=document.querySelector(`#videoUrl`),c=document.querySelector(`.upload`),l=document.querySelector(`.url-box`),u=document.querySelector(`.buttons`),d=null,f=null;function p(e){r.src=e,r.load(),i.style.display=`none`,r.style.display=`block`}async function m(t){try{let r=new URL(`./cinematic.html`,window.location.href);r.searchParams.set(`video`,t),await e.modal.open({id:n,url:r.toString(),fullScreen:!0,hideBackdrop:!0,hidePaper:!0}),console.log(`Cinematic modal opened`)}catch(e){console.error(`Cannot open cinematic:`,e),a.textContent=`Cannot open cinematic: `+e.message}}async function h(n){try{await e.broadcast.sendMessage(t,n,{destination:`ALL`})}catch(e){console.error(`Broadcast error:`,e),a.textContent=`Could not send command`}}o.addEventListener(`change`,e=>{let t=e.target.files[0];t&&(t.type.startsWith(`video/`)?(f=null,p(URL.createObjectURL(t)),a.textContent=`Local video only - not shared with players`):a.textContent=`Please select a video file`)}),document.querySelector(`#loadUrl`).addEventListener(`click`,async()=>{let e=s.value.trim();if(!e)a.textContent=`Please enter a video URL`;else try{let t=new URL(e);if(![`http:`,`https:`].includes(t.protocol)){a.textContent=`Please use an HTTP or HTTPS URL`;return}f=t.toString(),p(f),await m(f),await h({action:`LOAD`,url:f}),a.textContent=`Video sent to the room`}catch(e){console.error(e),a.textContent=`Invalid video URL or cannot open cinematic`}}),document.querySelector(`#play`).addEventListener(`click`,async()=>{try{await r.play(),f?(await h({action:`PLAY`,time:r.currentTime}),a.textContent=`Playing for everyone`):a.textContent=`Playing locally only`}catch(e){console.error(`Play error:`,e),a.textContent=`Cannot play video. Check the video source.`}}),document.querySelector(`#pause`).addEventListener(`click`,async()=>{r.pause(),f?(await h({action:`PAUSE`,time:r.currentTime}),a.textContent=`Paused for everyone`):a.textContent=`Paused locally`}),document.querySelector(`#stop`).addEventListener(`click`,async()=>{r.pause(),r.currentTime=0,f?(await h({action:`STOP`}),a.textContent=`Stopped for everyone`):a.textContent=`Stopped locally`}),e.onReady(async()=>{try{d=await e.player.getRole(),console.log(`Connected as:`,d),d===`PLAYER`?(c.style.display=`none`,l.style.display=`none`,u.style.display=`none`,r.controls=!1,a.textContent=`Waiting for Dungeon Master...`):a.textContent=`Connected as Dungeon Master`,e.broadcast.onMessage(t,async e=>{if(d!==`PLAYER`)return;let t=e.data;if(t&&typeof t==`object`)try{if(t.action===`LOAD`){if(typeof t.url!=`string`)return;let e=new URL(t.url);if(![`http:`,`https:`].includes(e.protocol))return;f=e.toString(),p(f),await m(f),a.textContent=`Video received from DM`}if(t.action===`PLAY`){if(!r.src)return;Number.isFinite(t.time)&&(r.currentTime=t.time),await r.play(),a.textContent=`DM is playing the cinematic`}t.action===`PAUSE`&&(r.pause(),Number.isFinite(t.time)&&(r.currentTime=t.time),a.textContent=`DM paused the cinematic`),t.action===`STOP`&&(r.pause(),r.currentTime=0,a.textContent=`DM stopped the cinematic`)}catch(e){console.error(`Video command error:`,e),a.textContent=`Could not play video. Check the video URL.`}})}catch(e){console.error(`Owlbear connection error:`,e),a.textContent=`Owlbear connection failed`}});