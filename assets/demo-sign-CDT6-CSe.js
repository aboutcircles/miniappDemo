import{o as c,a as i,s as d}from"./miniapp-sdk-CwjJjPPg.js";/* empty css              */const n=document.getElementById("status"),t=document.getElementById("signBtn"),s=document.getElementById("result"),o=document.getElementById("messageInput");let l=null;c(e=>{o.value=e});i(e=>{l=e,e?(n.className="status connected",n.innerHTML='Connected: <span class="addr">'+e+"</span>",t.disabled=!1):(n.className="status disconnected",n.textContent="Waiting for wallet connection...",t.disabled=!0)});t.addEventListener("click",async()=>{const e=o.value.trim();if(!e){s.className="result error show",s.textContent="Please enter a message to sign";return}t.disabled=!0,s.className="result pending show",s.textContent="Requesting signature approval from host app...";try{const{signature:a,verified:r}=await d(e);s.className="result success show",s.innerHTML=`
      Message signed successfully!
      <div class="sig-details">
        <strong>Verified</strong>
        <code>${r?"Yes":"No"}</code>
        <strong>Signature</strong>
        <code>${a}</code>
        <strong>Signer</strong>
        <code>${l}</code>
      </div>
    `}catch(a){s.className="result error show",s.textContent="Failed: "+a.message}t.disabled=!1});
