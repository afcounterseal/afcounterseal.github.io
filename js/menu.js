/* Counterseal site menu. One file for every page. v0.50, 2026-12-13; v0.71, 2026-12-14: item 'If the service fails' added under The Wallet.
   Each page carries a plain row of links inside <nav>; this script replaces it with the grouped menu. */
(function(){
var M=[
{t:"The Wallet",i:[["wallet.html","How it works","The blockchain that runs your wallet"],["privacy.html","Private balance","The Counterseal Private Ledger"],["wallet.html#recovery","Recovery","No seed phrase, and what replaces it"],["wallet.html#standby","If the service fails","A standby takes over. No lawyer decides"],["wallet.html#agents","AI agents","An agent pays within rules you approve"],["wallet.html#who","Who runs it","A smart contract, not a company"]]},
{t:"The Device",i:[["device.html","The Authenticator","One screen, one button, no private key"],["supply-chain.html","Supply-chain security","If a device is altered before it reaches you"],["device.html#identity","Your identity","More than one factor, never the phone alone"],["device.html#second","Your review group","Second opinions, recovery, a second Authenticator"]]},
{t:"Services",i:[["payments.html","Payments","For commerce and for software agents"],["weaving.html","Weaving","Aggregation and orderflow"],["privacy.html#railgun","Send to Railgun","A destination with Railgun's own privacy"]]},
{t:"Journal",i:[["journal.html","All articles","Long reads, with sources"],["heist-1.html","The heists, part 1","The Locked Room"],["heist-2.html","The heists, part 2","The Trail Out the Door"],["heist-3.html","The heists, part 3","No Backstop"],["heist-4.html","The heists, part 4","Fifty Signatures"]]},
{t:"Investors",h:"investors.html"},{t:"Contact",h:"investors.html#contact"}];
var nav=document.querySelector("header.nav nav");if(!nav)return;
function el(n,c,x){var e=document.createElement(n);if(c)e.className=c;if(x)e.textContent=x;return e;}
var tog=el("button","mtoggle","Menu");tog.type="button";tog.setAttribute("aria-expanded","false");
var ul=el("ul","menu");var groups=[];
M.forEach(function(g,n){var li=el("li",g.i?"grp":"");
 if(!g.i){var a=el("a","top",g.t);a.href=g.h;li.appendChild(a);ul.appendChild(li);return;}
 var b=el("button","top",g.t);b.type="button";b.setAttribute("aria-expanded","false");b.setAttribute("aria-controls","mdrop"+n);
 var d=el("div","drop");d.id="mdrop"+n;
 g.i.forEach(function(it){var a=el("a");a.href=it[0];a.appendChild(el("span","mt",it[1]));if(it[2])a.appendChild(el("span","md",it[2]));d.appendChild(a);});
 li.appendChild(b);li.appendChild(d);ul.appendChild(li);groups.push({li:li,b:b,g:g});
 b.addEventListener("click",function(e){e.stopPropagation();var open=li.classList.contains("open");closeAll();if(!open){li.classList.add("open");b.setAttribute("aria-expanded","true");}});
});
function closeAll(){groups.forEach(function(x){x.li.classList.remove("open");x.b.setAttribute("aria-expanded","false");});}
nav.textContent="";nav.classList.add("grouped");nav.appendChild(tog);nav.appendChild(ul);
tog.addEventListener("click",function(e){e.stopPropagation();var o=nav.classList.toggle("mopen");tog.setAttribute("aria-expanded",o?"true":"false");});
document.addEventListener("click",function(e){if(!nav.contains(e.target)){closeAll();nav.classList.remove("mopen");tog.setAttribute("aria-expanded","false");}});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){var f=document.activeElement,li=f&&f.closest?f.closest("li.grp"):null;closeAll();if(li){li.querySelector("button.top").focus();}}});
nav.addEventListener("focusout",function(e){if(e.relatedTarget&&!nav.contains(e.relatedTarget))closeAll();});
function mark(){var p=location.pathname.split("/").pop()||"index.html",here=p+location.hash;
 groups.forEach(function(x){var hit=false;x.g.i.forEach(function(it){if(it[0]===here||it[0]===p||(it[0].split("#")[0]===p&&it[0].indexOf("#")<0))hit=true;});
  /* a page listed in two groups (privacy.html) is marked by its exact address first */
  x.hit=hit;x.exact=x.g.i.some(function(it){return it[0]===here;});});
 var ex=groups.filter(function(x){return x.exact;}),any=groups.filter(function(x){return x.hit;});
 var win=ex.length?ex[0]:(any.length?any[0]:null);
 groups.forEach(function(x){x.b.classList.toggle("here",x===win);});}
mark();window.addEventListener("hashchange",mark);
})();
