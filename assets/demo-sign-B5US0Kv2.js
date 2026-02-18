import{o as c,s as l}from"./miniapp-sdk-DkZXM5qK.js";/* empty css              */const n=document.getElementById("status"),t=document.getElementById("signBtn"),e=document.getElementById("result"),i=document.getElementById("messageInput");let o=null;c(s=>{o=s,s?(n.className="status connected",n.innerHTML='Connected: <span class="addr">'+s+"</span>",t.disabled=!1):(n.className="status disconnected",n.textContent="Waiting for wallet connection...",t.disabled=!0)});t.addEventListener("click",async()=>{const s=i.value.trim();if(!s){e.className="result error show",e.textContent="Please enter a message to sign";return}t.disabled=!0,e.className="result pending show",e.textContent="Requesting signature approval from host app...";try{const{signature:a,verified:r}=await l(s);e.className="result success show",e.innerHTML=`
      Message signed successfully!
      <div class="sig-details">
        <strong>Verified</strong>
        <code>${r?"Yes":"No"}</code>
        <strong>Signature</strong>
        <code>${a}</code>
        <strong>Signer</strong>
        <code>${o}</code>
      </div>
    `}catch(a){e.className="result error show",e.textContent="Failed: "+a.message}t.disabled=!1});
