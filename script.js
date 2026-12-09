const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';}));

document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));button.classList.add('active');
  const filter=button.dataset.filter;
  document.querySelectorAll('.gallery-item').forEach(item=>item.classList.toggle('hidden',filter!=='all'&&item.dataset.category!==filter));
}));
const lightbox=document.querySelector('#lightbox');
document.querySelectorAll('.gallery-item').forEach(item=>item.addEventListener('click',()=>{
  lightbox.querySelector('img').src=item.querySelector('img').src;
  lightbox.querySelector('img').alt=item.querySelector('img').alt;
  lightbox.querySelector('p').textContent=item.dataset.caption;
  lightbox.classList.add('open');
}));
function closeLightbox(){lightbox.classList.remove('open');lightbox.querySelector('img').src='';}
lightbox.querySelector('.lightbox-close').addEventListener('click',closeLightbox);
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});

document.querySelector('#year').textContent=new Date().getFullYear();
document.querySelector('#enquiryForm').addEventListener('submit',e=>{
  e.preventDefault();const data=new FormData(e.currentTarget);
  const phone='91XXXXXXXXXX'; // Replace with the studio's WhatsApp number before launch.
  const message=[`Hello Sangeeta ji, I'd like to make an enquiry.`,`Name: ${data.get('name')}`,`Phone: ${data.get('phone')}`,`Service: ${data.get('service')}`,`Preferred date: ${data.get('date')||'Not specified'}`,`Occasion: ${data.get('occasion')||'Not specified'}`,`Message: ${data.get('message')||'Not specified'}`].join('\n');
  if(phone.includes('X')){document.querySelector('.form-status').textContent='Demo form ready. Add the studio WhatsApp number to enable sending.';return;}
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`,'_blank','noopener');
});
