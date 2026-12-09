// Edit the sample products below with your real product names, rates and units.
const SHOP_WHATSAPP = "9779828302735";
const PRODUCTS = [
 {id:1,name:"Indian Elastic 1.5 inch",category:"Indian Elastic",price:350,unit:"per roll / confirm unit",emoji:"🧵",note:"Sample price – verify before publishing"},
 {id:2,name:"Indian Elastic 1.75 inch",category:"Indian Elastic",price:410,unit:"per roll / confirm unit",emoji:"🧵",note:"Sample price – verify before publishing"},
 {id:3,name:"Nepali Elastic 1 inch",category:"Nepali Elastic",price:195,unit:"per roll / confirm unit",emoji:"🧶",note:"Sample price – verify before publishing"},
 {id:4,name:"Overlock Thread – White",category:"Overlock Thread",price:390,unit:"per cone / confirm unit",emoji:"🪡",note:"Sample price – verify before publishing"},
 {id:5,name:"Overlock Thread – Black",category:"Overlock Thread",price:430,unit:"per cone / confirm unit",emoji:"🪡",note:"Sample price – verify before publishing"},
 {id:6,name:"Jambu Cone Dhaga – 2 Ply",category:"Jambu Dhaga",price:170,unit:"per cone / confirm unit",emoji:"🧵",note:"Sample price – verify before publishing"},
 {id:7,name:"Jambu Cone Dhaga – 1 Ply",category:"Jambu Dhaga",price:180,unit:"per cone / confirm unit",emoji:"🧵",note:"Sample price – verify before publishing"},
 {id:8,name:"X Dori",category:"Dori",price:5.5,unit:"per piece / confirm unit",emoji:"〰️",note:"Sample price – verify before publishing"},
 {id:9,name:"Premium Dori",category:"Dori",price:0,unit:"Contact shop for price",emoji:"〰️",note:"Price not yet entered"},
 {id:10,name:"Ziplock",category:"Ziplock & PP",price:0,unit:"Contact shop for price",emoji:"📦",note:"Price not yet entered"},
 {id:11,name:"PP Materials",category:"Ziplock & PP",price:0,unit:"Contact shop for price",emoji:"📦",note:"Price not yet entered"}
];
let cart = JSON.parse(localStorage.getItem("balajiCart")||"{}");
let activeCategory = "All";
const money = n => "Rs. " + Number(n).toLocaleString("en-IN",{maximumFractionDigits:2});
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
 document.getElementById("products").innerHTML=list.length?list.map(p=>`<article class="product"><div class="visual">${p.emoji}</div><div class="info"><div class="meta">${p.category}</div><h3>${p.name}</h3><div class="price">${p.price>0?money(p.price):"Ask for price"}</div><div class="unit">${p.price>0?p.unit:"Contact shop"}</div><button class="add" onclick="addToCart(${p.id})">${p.price>0?"+ Add to cart":"Ask price on WhatsApp"}</button></div></article>`).join(""):`<div class="empty">No matching products found.</div>`;
}
function addToCart(id){
 const p=PRODUCTS.find(x=>x.id===id); if(!p.price){openWhatsApp("Namaste, please share the price for "+p.name+".");return}
 cart[id]=(cart[id]||0)+1;save();toast(p.name+" added to cart");
}
function toast(msg){const el=document.createElement("div");el.textContent=msg;el.style="position:fixed;bottom:78px;left:50%;transform:translateX(-50%);background:#18231e;color:white;padding:11px 16px;border-radius:99px;z-index:20;font-size:13px";document.body.appendChild(el);setTimeout(()=>el.remove(),1800)}
function cartLines(){
 return Object.entries(cart).map(([id,qty])=>({p:PRODUCTS.find(p=>p.id===Number(id)),qty})).filter(x=>x.p);
}
function total(){return cartLines().reduce((s,x)=>s+x.p.price*x.qty,0)}
function renderCart(){
 const lines=cartLines(); const box=document.getElementById("cartItems");
 document.getElementById("cartSub").textContent=lines.length+" product types";
 box.innerHTML=lines.length?lines.map(({p,qty})=>`<div class="cartline"><div><b>${p.name}</b><div class="tiny muted">${money(p.price)} × ${qty}</div></div><div class="qty"><button onclick="changeQty(${p.id},-1)">−</button>${qty}<button onclick="changeQty(${p.id},1)">+</button></div><b>${money(p.price*qty)}</b></div>`).join(""):`<div class="empty">Your cart is empty. Add some products first.</div>`;
 document.getElementById("cartTotal").textContent=money(total());
}
function changeQty(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];save();renderCart()}
function updateCheckoutTotal(){document.getElementById("checkoutTotal").textContent=money(total())}
function buildOrder(){
 const lines=cartLines(); const name=document.getElementById("custName").value.trim(),phone=document.getElementById("custPhone").value.trim();
 if(!lines.length){alert("Your cart is empty.");return null}
 if(!name||!phone){alert("Please enter your name and phone number.");return null}
 const payment=document.getElementById("payment").value;
 const items=lines.map(x=>`• ${x.p.name} — ${x.qty} × ${money(x.p.price)} = ${money(x.qty*x.p.price)}`).join("\n");
 return {name,phone,address:document.getElementById("custAddress").value.trim(),payment,note:document.getElementById("custNote").value.trim(),items,total:total(),created:new Date().toISOString()};
}
function placeOrder(toWhatsApp){
 const order=buildOrder();if(!order)return;
 const message=`BALAJI MATERIAL TRADERS – ORDER\nName: ${order.name}\nPhone: ${order.phone}\nAddress/Pickup: ${order.address||"Not provided"}\n\nITEMS\n${order.items}\n\nTOTAL: ${money(order.total)}\nPayment: ${order.payment}\nNote: ${order.note||"None"}\n\nPlease confirm availability and order.`;
 if(toWhatsApp){
   openWhatsApp(message);
   document.getElementById("successText").textContent="Your WhatsApp order message is ready. Press Send in WhatsApp to deliver it to the shop.";
 }else{
   const saved=JSON.parse(localStorage.getItem("balajiCustomerOrders")||"[]");saved.push(order);localStorage.setItem("balajiCustomerOrders",JSON.stringify(saved));
   document.getElementById("successText").textContent="Your order has been saved on this device as a demo. To make sure the shop receives it, also send it through WhatsApp.";
 }
 cart={};save();showPage("success");
}
function openWhatsApp(message){window.open("https://wa.me/"+SHOP_WHATSAPP+"?text="+encodeURIComponent(message),"_blank")}
document.getElementById("year").textContent=new Date().getFullYear();
renderCategories();renderProducts();updateCartCount();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
