const form=document.querySelector("#requests");
const button=form.querySelector("button");
const message=form.querySelector("[role=status]");
button.disabled=false;
form.addEventListener("submit",async event=>{
 event.preventDefault();
 if(button.disabled)return;
 button.disabled=true;
 message.textContent="Submitting…";
 try {
 const response=await fetch("https://obvkgcdfqheuangdwxnb.supabase.co/functions/v1/rider-request",{method:"POST",credentials:"omit",headers:{"Content-Type":"application/json"},body:JSON.stringify({topic:form.querySelector("select").value,email:form.querySelector("input").value.trim()}),signal:AbortSignal.timeout(15000)});
 if(response.status!==202)throw Error();
 message.textContent="Request received. Watch your email for follow-up. No account has been deleted.";
 form.reset();
 } catch {message.textContent="We could not confirm your request. Check your connection and email address, then try again.";}
 finally {button.disabled=false;}
});