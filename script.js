document.querySelectorAll('[data-year]').forEach((el)=>{el.textContent=new Date().getFullYear()});
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')})}
const contactForm=document.querySelector('[data-contact-form]');
if(contactForm){contactForm.addEventListener('submit',(event)=>{event.preventDefault();const data=new FormData(contactForm);const recipient='l9910844@gmail.com';const subject=encodeURIComponent('Project enquiry from '+(data.get('name')||''));const body=encodeURIComponent('Name: '+data.get('name')+'\nEmail: '+data.get('email')+'\nBusiness: '+(data.get('company')||'')+'\nInterested in: '+data.get('service')+'\n\n'+data.get('message'));const status=contactForm.querySelector('.form-status');window.location.href='mailto:'+recipient+'?subject='+subject+'&body='+body;status.textContent='Your email app should open with the message ready to send.'})}
