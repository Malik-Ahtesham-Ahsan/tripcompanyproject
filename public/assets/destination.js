(function(){
  "use strict";
  var q=new URLSearchParams(location.search), code=(q.get("country")||"FR").toUpperCase().replace(/[^A-Z]/g,"").slice(0,2);
  var name="Destination";
  try{name=new Intl.DisplayNames([document.documentElement.lang||"en-GB","en"],{type:"region"}).of(code)||code;}catch(e){name=code||"Destination";}
  if(code==="CD")name="DR Congo"; if(code==="CG")name="Congo";
  var $=function(id){return document.getElementById(id);};
  document.title=name+" travel & visa guidance | TravelVista Ltd";
  $("destination-title").innerHTML='<span class="v3-ln">Discover '+name.replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];})+'</span><span class="v3-ln"><em>with TravelVista.</em></span>';
  $("destination-breadcrumb").textContent=name; $("destination-name-inline").textContent=name;
  $("destination-lead").textContent="Planning a trip to "+name+"? TravelVista can help you understand the visa and travel preparation steps relevant to your circumstances.";
  var flag=$("destination-flag"); flag.src="/assets/v2/flags-all/"+code.toLowerCase()+".svg"; flag.alt=name+" flag"; flag.onerror=function(){flag.hidden=true;};
  var msg="Hello TravelVista, I would like guidance about travelling to "+name+". Please let me know the visa and document requirements for my circumstances.";
  var wa="https://wa.me/447862609755?text="+encodeURIComponent(msg);
  $("destination-consult").href=wa; $("destination-whatsapp").href=wa; $("destination-contact").href="/contact?destination="+encodeURIComponent(code);
})();
