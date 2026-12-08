// Mobile navigation, scroll reveals, contact form and footer year.
const menuButton=document.querySelector('.menu-toggle');
const primaryNav=document.querySelector('.primary-nav');
function closeMenu(){if(!menuButton||!primaryNav)return;menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation menu');primaryNav.classList.remove('is-open');document.body.classList.remove('menu-open');}
if(menuButton&&primaryNav){
 menuButton.addEventListener('click',()=>{const isOpen=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!isOpen));menuButton.setAttribute('aria-label',isOpen?'Open navigation menu':'Close navigation menu');primaryNav.classList.toggle('is-open',!isOpen);document.body.classList.toggle('menu-open',!isOpen);});
 primaryNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
 document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
 document.addEventListener('click',event=>{if(primaryNav.classList.contains('is-open')&&!primaryNav.contains(event.target)&&!menuButton.contains(event.target))closeMenu();});
}
const revealItems=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 const revealObserver=new IntersectionObserver((entries,observer)=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});},{threshold:.12,rootMargin:'0px 0px -35px 0px'});
 revealItems.forEach(item=>revealObserver.observe(item));
}else{revealItems.forEach(item=>item.classList.add('is-visible'));}
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
// Until a form endpoint is connected, open a pre-filled email enquiry.
const enquiryForm=document.getElementById('enquiry-form');const formStatus=document.getElementById('form-status');
if(enquiryForm){enquiryForm.addEventListener('submit',event=>{event.preventDefault();if(!enquiryForm.reportValidity())return;const data=new FormData(enquiryForm);const subject=encodeURIComponent(`Vee-usuals project enquiry — ${data.get('brand')||data.get('name')}`);const body=encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nBrand: ${data.get('brand')||'Not provided'}\nService: ${data.get('service')}\n\nProject details:\n${data.get('description')}`);if(formStatus)formStatus.textContent='Opening your email app with your enquiry…';window.location.href=`mailto:visionozuah@gmail.com?subject=${subject}&body=${body}`;});}