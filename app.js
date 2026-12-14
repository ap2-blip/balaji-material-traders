// Edit the sample products below with your real product names, rates and units.
const SHOP_WHATSAPP = "9779828302735";
const PRODUCTS = [
 {id:1,name:"Indian Elastic GR & Galaxy 1.5 inch",category:"Indian Elastic",price:350,unit:"Wholesale price",emoji:"🧵"},
 {id:2,name:"Indian Elastic GR & Galaxy 1.75 inch",category:"Indian Elastic",price:410,unit:"Wholesale price",emoji:"🧵"},
 {id:3,name:"Indian Elastic GR 2 inch",category:"Indian Elastic",price:420,unit:"Wholesale price",emoji:"🧵"},
 {id:4,name:"Indian Elastic 4TE Sawa 1.25 inch",category:"Indian Elastic",price:280,unit:"Wholesale price",emoji:"🧵"},
 {id:5,name:"Indian Elastic 4TE 1 inch",category:"Indian Elastic",price:230,unit:"Wholesale price",emoji:"🧵"},
 {id:6,name:"GFLEX Pawan ¾ inch",category:"Nepali Elastic",price:170,unit:"Wholesale price",emoji:"🧶"},
 {id:7,name:"GFLEX 1 inch",category:"Nepali Elastic",price:195,unit:"Wholesale price",emoji:"🧶"},
 {id:8,name:"GFLEX Sawa 1.25 inch",category:"Nepali Elastic",price:245,unit:"Wholesale price",emoji:"🧶"},
 {id:9,name:"GFLEX 1.5 inch",category:"Nepali Elastic",price:295,unit:"Wholesale price",emoji:"🧶"},
 {id:10,name:"GFLEX 1.75 inch",category:"Nepali Elastic",price:345,unit:"Wholesale price",emoji:"🧶"},
 {id:11,name:"GFLEX 2 inch",category:"Nepali Elastic",price:395,unit:"Wholesale price",emoji:"🧶"},
 {id:12,name:"Hatti Pawan ¾ inch",category:"Hatti Elastic",price:130,unit:"Wholesale price",emoji:"🧶"},
 {id:13,name:"Hatti 1 inch",category:"Hatti Elastic",price:170,unit:"Wholesale price",emoji:"🧶"},
 {id:14,name:"Hatti Sawa 1.25 inch",category:"Hatti Elastic",price:200,unit:"Wholesale price",emoji:"🧶"},
 {id:15,name:"Hatti 1.5 inch",category:"Hatti Elastic",price:250,unit:"Wholesale price",emoji:"🧶"},
 {id:16,name:"Hatti 1.75 inch",category:"Hatti Elastic",price:290,unit:"Wholesale price",emoji:"🧶"},
 {id:17,name:"Hatti 2 inch",category:"Hatti Elastic",price:330,unit:"Wholesale price",emoji:"🧶"},
 {id:18,name:"Anmol Pawan ¾ inch",category:"Anmol Elastic",price:160,unit:"Wholesale price",emoji:"🧶"},
 {id:19,name:"Anmol Sawa 1.25 inch",category:"Anmol Elastic",price:230,unit:"Wholesale price",emoji:"🧶"},
 {id:20,name:"Anmol 1.5 inch",category:"Anmol Elastic",price:265,unit:"Wholesale price",emoji:"🧶"},
 {id:21,name:"Anmol 1.75 inch",category:"Anmol Elastic",price:310,unit:"Wholesale price",emoji:"🧶"},
 {id:22,name:"Anmol 2 inch",category:"Anmol Elastic",price:355,unit:"Wholesale price",emoji:"🧶"},
 {id:23,name:"5 No. Role Zipper",category:"Role Zipper",price:650,unit:"Wholesale price",emoji:"🤐"},
 {id:24,name:"Jambu Cone Dhaga 2 Ply",category:"Dhago & Accessories",price:170,unit:"Wholesale price",emoji:"🧵"},
 {id:25,name:"Jambu Cone 1 Ply",category:"Dhago & Accessories",price:180,unit:"Wholesale price",emoji:"🧵"},
 {id:26,name:"1 Ply Medium Cone",category:"Dhago & Accessories",price:85,unit:"Wholesale price",emoji:"🧵"},
 {id:27,name:"1 Ply Medium Cone (Local)",category:"Dhago & Accessories",price:75,unit:"Wholesale price",emoji:"🧵"},
 {id:28,name:"Overlock Dhaga",category:"Dhago & Accessories",price:430,unit:"Per kg",emoji:"🪡"},
 {id:30,name:"X Dori Normal",category:"Dhago & Accessories",price:5.5,unit:"Per pcs",emoji:"〰️"},
 {id:50,name:"X Dori Heavy",category:"Dhago & Accessories",price:7.4,unit:"Per pcs",emoji:"〰️",description:"Thicker than normal X Dori and heavier in weight."},
 {id:31,name:"Tag Dori",category:"Dhago & Accessories",price:230,unit:"Per packet (1,000 pcs)",emoji:"〰️"},
 {id:32,name:"Plain Button",category:"Dhago & Accessories",price:1500,unit:"Wholesale price",emoji:"🔘"},
 {id:33,name:"Jeans Button",category:"Dhago & Accessories",price:0.90,unit:"Per pcs",emoji:"🔘"},
 {id:34,name:"Size Label Small",category:"Dhago & Accessories",price:500,unit:"Wholesale price",emoji:"🏷️"},
 {id:35,name:"Size Label Big",category:"Dhago & Accessories",price:600,unit:"Wholesale price",emoji:"🏷️"},
 {id:36,name:"Panda Chak",category:"Dhago & Accessories",price:250,unit:"Wholesale price",emoji:"🧷"},
 {id:37,name:"Tailor Number",category:"Dhago & Accessories",price:300,unit:"Wholesale price",emoji:"🏷️",image:"./images/tailor-number-34.jpg"},
 {id:38,name:"Sticker Label",category:"Dhago & Accessories",price:200,unit:"Wholesale price",emoji:"🏷️"},
 {id:39,name:"Silicon Dhaga",category:"Dhago & Accessories",price:200,unit:"Wholesale price",emoji:"🧵",image:"./images/silicon-dhaga.jpg"},
 {id:40,name:"Fashion Label",category:"Dhago & Accessories",price:1400,unit:"Wholesale price",emoji:"🏷️",image:"./images/fashion-label-22.jpg"},
 {id:41,name:"XL / 2XL Kapda Wala",category:"Dhago & Accessories",price:50,unit:"Wholesale price",emoji:"🏷️"},
 {id:42,name:"Trouser Pati",category:"Dhago & Accessories",price:1250,unit:"Wholesale price",emoji:"🧵"},
 {id:43,name:"Trouser Pati Badka",category:"Dhago & Accessories",price:1500,unit:"Wholesale price",emoji:"🧵"},
 {id:44,name:"PP per kg",category:"Dhago & Accessories",price:440,unit:"Wholesale price",emoji:"📦"},
 {id:45,name:"1 Ply Small Cone",category:"Dhago & Accessories",price:45,unit:"Wholesale price",emoji:"🧵"},
 {id:46,name:"1 Ply Small Cone (Local)",category:"Dhago & Accessories",price:40,unit:"Wholesale price",emoji:"🧵"},
 {id:47,name:"Pattern Paper",category:"Dhago & Accessories",price:230,unit:"Wholesale price",emoji:"📄"},
 {id:48,name:"Runner per kg",category:"Dhago & Accessories",price:850,unit:"Wholesale price",emoji:"🧵"},
 {id:49,name:"Button Plastic Wala",category:"Dhago & Accessories",price:260,unit:"Wholesale price",emoji:"🔘"}
];
let cart = JSON.parse(localStorage.getItem("balajiCart")||"{}");
let activeCategory = "All";
const money = n => "Rs. " + Number(n).toLocaleString("en-IN",{maximumFractionDigits:2});
const OVERLOCK_PRICES={Black:430,White:390,Grey:450,Blue:450};
function save(){localStorage.setItem("balajiCart",JSON.stringify(cart));updateCartCount()}
function updateCartCount(){document.getElementById("cartCount").textContent=Object.values(cart).reduce((a,b)=>a+b,0)}
function showPage(page){
 ["home","cart","checkout","success","account"].forEach(p=>document.getElementById(p+"Page").classList.toggle("hidden",p!==page));
 document.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("active",b.dataset.page===page || (page==="checkout"&&b.dataset.page==="cart")));
 if(page==="cart")renderCart(); if(page==="checkout")updateCheckoutTotal();
 window.scrollTo({top:0,behavior:"smooth"});
}
function renderCategories(){
 const cats=["All",...new Set(PRODUCTS.map(p=>p.category))];
 document.getElementById("categories").innerHTML=cats.map(c=>`<button class="chip ${c===activeCategory?"active":""}" onclick="setCategory(${JSON.stringify(c)})">${c}</button>`).join("");
}
function setCategory(c){activeCategory=c;renderCategories();renderProducts()}
function renderProducts(){
 const q=(document.getElementById("search").value||"").toLowerCase();
 const list=PRODUCTS.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(p.name+" "+p.category).toLowerCase().includes(q));
 document.getElementById("productCount").textContent=list.length+" items";
 document.getElementById("products").innerHTML=list.length?list.map(p=>`<article class="product"><div class="visual">${p.image?`<img src="${p.image}" alt="${p.name}" loading="lazy" style="width:100%;height:100%;object-fit:contain">`:p.emoji}</div><div class="info"><div class="meta">${p.category}</div><h3>${p.name}</h3><div class="price" id="${p.id===28?"overlockPrice":""}">${p.id===28?money(OVERLOCK_PRICES.Black):p.price>0?money(p.price):"Ask for price"}</div><div class="unit">${p.price>0?p.unit:"Contact shop"}</div>${p.description?`<div class="unit">${p.description}</div>`:""}${p.id===28?`<label style="display:block;margin:8px 0;font-size:13px">Colour<select id="overlockColour-28" onchange="updateOverlockColour(this.value)" style="width:100%;padding:9px;margin-top:4px;border:1px solid #ccc;border-radius:8px"><option>Black</option><option>White</option><option>Grey</option><option>Blue</option></select></label><label style="display:block;margin:8px 0;font-size:13px">Quantity (kg)<input id="kgQty-${p.id}" type="number" min="1" max="100" step="0.1" value="1" style="width:100%;padding:9px;margin-top:4px;border:1px solid #ccc;border-radius:8px"></label>`:[30,50].includes(p.id)?`<label style="display:block;margin:8px 0;font-size:13px">Colour<select id="xColour-${p.id}" style="width:100%;padding:9px;margin-top:4px;border:1px solid #ccc;border-radius:8px"><option value="Black">Black</option><option value="White">White</option></select></label></div><label style="display:block;margin:8px 0;font-size:13px">Quantity (pcs)<input id="pcsQty-${p.id}" type="number" min="100" max="100000" step="100" value="100" style="width:100%;padding:9px;margin-top:4px;border:1px solid #ccc;border-radius:8px"></label>`:p.id===40?`<label style="display:block;margin:8px 0;font-size:13px">Select size (1–50)<select id="fashionLabelSize" style="width:100%;padding:9px;margin-top:4px;border:1px solid #ccc;border-radius:8px">${Array.from({length:50},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join("")}</select></label>`:p.id===31?`<label style="display:block;margin:8px 0;font-size:13px">Colour<select id="tagColour" style="width:100%;padding:9px;margin-top:4px;border:1px solid #ccc;border-radius:8px"><option value="Black">Black</option><option value="White">White</option></select></label>`:p.id===33?`<label style="display:block;margin:8px 0;font-size:13px">Colour<select id="jeansButtonColour" onchange="updateJeansButtonPreview()" style="width:100%;padding:9px;margin-top:4px;border:1px solid #ccc;border-radius:8px"><option value="Silver">Silver</option><option value="Antique Gold">Antique Gold</option></select></label><div id="jeansButtonPreview" style="display:flex;align-items:center;gap:12px;margin:8px 0 12px;padding:10px;border:1px solid #e3e9e5;border-radius:12px;background:#f8faf8"><div id="jeansButtonPreviewSwatch" style="width:64px;height:64px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#c6c9cc 35%,#70757a 68%,#34383c);border:3px solid #aeb4b8;box-shadow:inset 0 0 0 5px #777,inset 0 0 0 8px #d8dadd"></div><div><strong id="jeansButtonPreviewName">Silver</strong><div style="font-size:12px;color:#718078">Colour preview</div></div></div><label style="display:block;margin:8px 0;font-size:13px">Quantity (pcs)<input id="pcsQty-${p.id}" type="number" min="100" max="100000" step="100" value="100" style="width:100%;padding:9px;margin-top:4px;border:1px solid #ccc;border-radius:8px"></label>`:""}<button class="add" onclick="addToCart(${p.id})">${p.price>0?"Add to cart":"Ask price on WhatsApp"}</button></div></article>`).join(""):`<div class="empty">No matching products found.</div>`;
}
function updateJeansButtonPreview(){const s=document.getElementById("jeansButtonColour"),n=document.getElementById("jeansButtonPreviewName"),sw=document.getElementById("jeansButtonPreviewSwatch");if(!s||!n||!sw)return;const gold=s.value==="Antique Gold";n.textContent=s.value;sw.style.background=gold?"radial-gradient(circle at 35% 30%,#fff3c4,#c49a45 35%,#76521d 68%,#3f2a0b)":"radial-gradient(circle at 35% 30%,#fff,#c6c9cc 35%,#70757a 68%,#34383c)";sw.style.borderColor=gold?"#b58a36":"#aeb4b8"}
function updateOverlockColour(colour){const price=document.getElementById("overlockPrice");if(price)price.textContent=money(OVERLOCK_PRICES[colour]||430)}
function addToCart(id){
 const p=PRODUCTS.find(x=>x.id===id); if(!p.price){openWhatsApp("Namaste, please share the price for "+p.name+".");return}
 const size=id===40?document.getElementById("fashionLabelSize").value:null;const colour=id===28?document.getElementById("overlockColour-28").value:id===33?document.getElementById("jeansButtonColour").value:[30,31,50].includes(id)?document.getElementById(id===31?"tagColour": "xColour-"+id).value:null;const cartKey=size?String(id)+"-SIZE-"+size:colour?String(id)+"-"+colour:String(id);if(id===28){const field=document.getElementById("kgQty-"+id);const kg=Number(field?.value);if(!Number.isFinite(kg)||kg<1||kg>100||Math.round(kg*10)!==kg*10){alert("Please enter between 1 and 100 kg, in 0.1 kg steps.");return}cart[cartKey]=Math.min(100,Math.round(((cart[cartKey]||0)+kg)*10)/10);if(field)field.value="1";}else if([30,33,50].includes(id)){const field=document.getElementById("pcsQty-"+id);const pcs=Number(field?.value);if(!Number.isSafeInteger(pcs)||pcs<100||pcs>100000||pcs%100!==0||(cart[cartKey]||0)+pcs>100000){alert("Order must be 100 to 100,000 pcs, in multiples of 100 (100, 200, 1,000, 1,100, etc.).");return}cart[cartKey]=(cart[cartKey]||0)+pcs;if(field)field.value="100";}else{cart[cartKey]=(cart[cartKey]||0)+1;}save();toast(p.name+(colour?" ("+colour+")":"")+" added to cart");
}
function toast(msg){const el=document.createElement("div");el.textContent=msg;el.style="position:fixed;bottom:78px;left:50%;transform:translateX(-50%);background:#18231e;color:white;padding:11px 16px;border-radius:99px;z-index:20;font-size:13px";document.body.appendChild(el);setTimeout(()=>el.remove(),1800)}
function cartLines(){
 return Object.entries(cart).map(([key,qty])=>{const parts=key.split("-");const base=PRODUCTS.find(p=>p.id===Number(parts[0]));const size=base?.id===40?parts[2]||null:null;const colour=base?.id===40?null:parts.slice(1).join("-")||null;const p=base&&base.id===28?{...base,price:OVERLOCK_PRICES[colour||"Black"]}:base;return {key,p,colour,size,qty}}).filter(x=>x.p);
}
function total(){return cartLines().reduce((s,x)=>s+x.p.price*x.qty,0)}
function renderCart(){
 const lines=cartLines(); const box=document.getElementById("cartItems");
 document.getElementById("cartSub").textContent=lines.length+" product types";
 box.innerHTML=lines.length?lines.map(({key,p,colour,size,qty})=>`<div class="cartline"><div><b>${p.name}${size?" (Size "+size+")":colour?" ("+colour+")":""}</b><div class="tiny muted">${money(p.price)} × ${qty} ${[28].includes(p.id)?"kg":[30,33,50].includes(p.id)?"pcs":p.id===31?"packets":""}</div></div><div class="qty">${[28].includes(p.id)?`<input type="number" min="1" max="100" step="0.1" value="${qty}" onchange="updateKgQty(\u0027${key}\u0027,this.value)" style="width:78px;padding:7px;border:1px solid #ccc;border-radius:8px">`: ([30,33,50].includes(p.id)?`<input type="number" min="100" max="100000" step="100" value="${qty}" onchange="updatePieceQty(\u0027${key}\u0027,this.value)" style="width:90px;padding:7px;border:1px solid #ccc;border-radius:8px">`:`<button onclick="changeQty(\u0027${key}\u0027,-1)">−</button>${qty}<button onclick="changeQty(\u0027${key}\u0027,1)">More</button>`)}<button onclick="removeFromCart(\u0027${key}\u0027)">Remove</button></div><b>${money(p.price*qty)}</b></div>`).join(""):`<div class="empty">Your cart is empty. Add some products first.</div>`;
 document.getElementById("cartTotal").textContent=money(total());
}
function changeQty(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];save();renderCart()}
function updateKgQty(key,value){const kg=Number(value);if(!Number.isFinite(kg)||kg<1||kg>100||Math.round(kg*10)!==kg*10){alert("Please enter between 1 and 100 kg, in 0.1 kg steps.");renderCart();return}cart[key]=kg;save();renderCart()}
function updatePieceQty(key,value){const pcs=Number(value);if(!Number.isSafeInteger(pcs)||pcs<100||pcs>100000||pcs%100!==0){alert("Enter 100 to 100,000 pcs in multiples of 100 only (100, 200, 1,000, 1,100, etc.).");renderCart();return}cart[key]=pcs;save();renderCart()}
function removeFromCart(id){delete cart[id];save();renderCart()}
function updateCheckoutTotal(){document.getElementById("checkoutTotal").textContent=money(total())}

function toggleEsewaPayment(){
 const selected=document.getElementById("payment").value;
 document.getElementById("esewaPaymentBox").classList.toggle("hidden",selected!=="eSewa QR payment");
}

function buildOrder(){
 const lines=cartLines(); const name=document.getElementById("custName").value.trim(),phone=document.getElementById("custPhone").value.trim();
 if(!lines.length){alert("Your cart is empty.");return null}
 if(!name||!phone){alert("Please enter your name and phone number.");return null}
 const payment=document.getElementById("payment").value;
 const transactionId=document.getElementById("esewaTxnId").value.trim();
 if(payment==="eSewa QR payment" && !transactionId){alert("Please enter your eSewa transaction ID after making the payment.");return null}
 const items=lines.map(x=>`• ${x.p.name}${x.size?" (Size "+x.size+")":x.colour?" ("+x.colour+")":""} — ${x.qty} ${[28].includes(x.p.id)?"kg":[30,33,50].includes(x.p.id)?"pcs":x.p.id===31?"packets":"pcs"} × ${money(x.p.price)} = ${money(x.qty*x.p.price)}`).join("\n");
 return {name,phone,address:document.getElementById("custAddress").value.trim(),payment,transactionId,note:document.getElementById("custNote").value.trim(),items,total:total(),created:new Date().toISOString()};
}
const ORDER_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxEo-Yxe9pfgxU9qdF6eXn9_m8hSFlIxC8GRdqWiK9qcA8mmSKlopBurzYuyl5-lnGNEA/exec";
async function placeOrder(toWhatsApp){
 const order=buildOrder();if(!order)return;
 const message=`BALAJI MATERIAL TRADERS – ORDER\nName: ${order.name}\nPhone: ${order.phone}\nAddress/Pickup: ${order.address||"Not provided"}\n\nITEMS\n${order.items}\n\nTOTAL: ${money(order.total)}\nPayment: ${order.payment}\nNote: ${order.note||"None"}\n\nPlease confirm availability and order.`;
 if(toWhatsApp){
   openWhatsApp(message);
   document.getElementById("successText").textContent="Your WhatsApp order message is ready. Press Send in WhatsApp to deliver it to the shop.";
   cart={};save();showPage("success");return;
 }
 const orderId="BTM-"+Date.now();
 const payload={
   orderId,
   customerName:order.name,
   phone:order.phone,
   products:order.items + (order.address ? "\\nAddress/Pickup: "+order.address : "") + (order.note ? "\\nNote: "+order.note : "") + (order.transactionId ? "\\neSewa Transaction ID: "+order.transactionId : ""),
   total:order.total,
   paymentMethod:order.payment
 };
 try{
   await fetch(ORDER_SCRIPT_URL,{
     method:"POST",
     mode:"no-cors",
     headers:{"Content-Type":"text/plain;charset=utf-8"},
     body:JSON.stringify(payload)
   });
   document.getElementById("successText").textContent="Your order request has been sent to the shop system. The shop will confirm your order and payment. If you do not hear back, please contact us on WhatsApp.";
   cart={};save();showPage("success");
 }catch(error){
   alert("Could not send your order. Please send it through WhatsApp instead.");
   openWhatsApp(message);
 }
}
function openWhatsApp(message){window.open("https://wa.me/"+SHOP_WHATSAPP+"?text="+encodeURIComponent(message),"_blank")}
document.getElementById("year").textContent=new Date().getFullYear();
renderCategories();renderProducts();updateCartCount();toggleEsewaPayment();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
