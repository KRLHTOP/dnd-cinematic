import{t as e}from"./lib-CJ49SHXf.js";var t=`dnd-cinematic`,n=`dnd-cinematic`,r=2500;document.querySelector(`#app`).innerHTML=`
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
      DND CINEMATIC SYSTEM • VERSION 1.0
    </footer>
  </main>
`;var i=document.querySelector(`#video`),a=document.querySelector(`#placeholder`),o=document.querySelector(`#status`),s=document.querySelector(`#file`),c=document.querySelector(`#videoUrl`),l=document.querySelector(`.upload`),u=document.querySelector(`.url-box`),d=document.querySelector(`.buttons`),f=null,p=null,m=!1;function h(e){i.src=e,i.load(),a.style.display=`none`,i.style.display=`block`}function g(e,t){console.error(e,t),o.textContent=e+`: `+(t?.message||`Unknown error`)}async function _(t,r=!1,i=0,a=0){try{let o=new URL(`./cinematic.html`,window.location.href);return o.searchParams.set(`video`,t),o.searchParams.set(`autoplay`,r?`1`:`0`),o.searchParams.set(`time`,String(i)),o.searchParams.set(`startAt`,String(a)),await e.modal.open({id:n,url:o.toString(),fullScreen:!0,hideBackdrop:!0,hidePaper:!0}),m=!0,!0}catch(e){return g(`CINEMATIC ERROR`,e),!1}}async function v(){try{await e.modal.close(n)}catch(e){console.error(`Could not close cinematic:`,e)}m=!1}async function y(n){try{await e.broadcast.sendMessage(t,n,{destination:`ALL`})}catch(e){g(`Broadcast error`,e)}}s.addEventListener(`change`,e=>{let t=e.target.files[0];t&&(t.type.startsWith(`video/`)?(p=null,m=!1,h(URL.createObjectURL(t)),o.textContent=`Local video only - not shared with players`):o.textContent=`Please select a video file`)}),document.querySelector(`#loadUrl`).addEventListener(`click`,async()=>{let e=c.value.trim();if(!e)o.textContent=`Please enter a video URL`;else try{let t=new URL(e);if(![`http:`,`https:`].includes(t.protocol)){o.textContent=`Please use an HTTP or HTTPS URL`;return}p=t.toString(),m=!1,h(p),await y({action:`LOAD`,url:p}),o.textContent=`Video loaded! Press PLAY when ready.`}catch(e){g(`Load URL error`,e)}}),document.querySelector(`#play`).addEventListener(`click`,async()=>{if(!p){try{await i.play(),o.textContent=`Playing locally only`}catch(e){g(`Play error`,e)}return}let e=i.currentTime,t=Date.now()+r;await _(p,!0,e,t)&&(await y({action:`PLAY`,time:e,startAt:t}),o.textContent=`Cinematic synchronized - PLAY sent!`)}),document.querySelector(`#pause`).addEventListener(`click`,async()=>{i.pause(),p?(await y({action:`PAUSE`,time:i.currentTime}),o.textContent=`PAUSE command sent`):o.textContent=`Paused locally`}),document.querySelector(`#stop`).addEventListener(`click`,async()=>{i.pause(),i.currentTime=0,p?(await y({action:`STOP`}),o.textContent=`STOP command sent`):o.textContent=`Stopped locally`}),e.onReady(async()=>{try{await e.action.setWidth(1e3),await e.action.setHeight(750),f=await e.player.getRole(),console.log(`Connected as:`,f),f===`PLAYER`?(l.style.display=`none`,u.style.display=`none`,d.style.display=`none`,i.controls=!1,o.textContent=`Waiting for Dungeon Master...`):o.textContent=`Connected as Dungeon Master`,e.broadcast.onMessage(t,async e=>{let t=e.data;if(t&&typeof t==`object`){if(t.action===`ENDED`)await v(),o.textContent=`Cinematic finished`;else if(f===`PLAYER`)try{if(t.action===`LOAD`){if(typeof t.url!=`string`)return;let e=new URL(t.url);if(![`http:`,`https:`].includes(e.protocol))return;p=e.toString(),m=!1,o.textContent=`Video ready - Waiting for DM to press PLAY`}if(t.action===`PLAY`){if(!p||!m&&!await _(p,!0,Number.isFinite(t.time)?t.time:0,Number.isFinite(t.startAt)?t.startAt:Date.now()))return;o.textContent=`DM is playing the cinematic`}t.action===`PAUSE`&&(o.textContent=`DM paused the cinematic`),t.action===`STOP`&&(o.textContent=`DM stopped the cinematic`,m=!1)}catch(e){g(`Video command error`,e)}}})}catch(e){g(`Owlbear connection error`,e)}});