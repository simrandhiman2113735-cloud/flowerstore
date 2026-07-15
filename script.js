// Navbar scroll
const navbar=document.querySelector('.navbar-custom');
window.addEventListener('scroll',()=>{
  navbar.classList.toggle('scrolled',window.scrollY>50);
  document.querySelector('.back-to-top').classList.toggle('show',window.scrollY>400);
});

// Mobile menu
const hamburger=document.querySelector('.hamburger');
const mobileMenu=document.querySelector('.mobile-menu');
const mobileClose=document.querySelector('.mobile-close');
hamburger.addEventListener('click',()=>mobileMenu.classList.add('active'));
mobileClose.addEventListener('click',()=>mobileMenu.classList.remove('active'));
document.querySelectorAll('.mobile-menu a').forEach(a=>a.addEventListener('click',()=>mobileMenu.classList.remove('active')));

// Scroll animations
const observerOptions={threshold:0.15,rootMargin:'0px 0px -50px 0px'};
const observer=new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}});
},observerOptions);
document.querySelectorAll('.fade-up,.fade-left,.fade-right').forEach(el=>observer.observe(el));

// Particles
const canvas=document.getElementById('particles-canvas');
if(canvas){
  const ctx=canvas.getContext('2d');
  let particles=[];
  function resizeCanvas(){canvas.width=canvas.parentElement.offsetWidth;canvas.height=canvas.parentElement.offsetHeight}
  resizeCanvas();window.addEventListener('resize',resizeCanvas);
  class Particle{
    constructor(){this.reset()}
    reset(){this.x=Math.random()*canvas.width;this.y=Math.random()*canvas.height;this.size=Math.random()*3+1;this.speedX=Math.random()*.5-.25;this.speedY=Math.random()*-.5-.1;this.opacity=Math.random()*.5+.2;this.life=Math.random()*200+100}
    update(){this.x+=this.speedX;this.y+=this.speedY;this.life--;this.opacity=Math.max(0,this.opacity-.002);if(this.life<=0||this.opacity<=0)this.reset()}
    draw(){ctx.beginPath();ctx.arc(this.x,this.y,this.size,0,Math.PI*2);ctx.fillStyle=`rgba(196,164,173,${this.opacity})`;ctx.fill()}
  }
  for(let i=0;i<40;i++)particles.push(new Particle());
  function animateParticles(){ctx.clearRect(0,0,canvas.width,canvas.height);particles.forEach(p=>{p.update();p.draw()});requestAnimationFrame(animateParticles)}
  animateParticles();
}

// Button ripple
document.querySelectorAll('.btn-primary-custom').forEach(btn=>{
  btn.addEventListener('click',function(e){
    const ripple=document.createElement('span');
    ripple.classList.add('ripple');
    const rect=this.getBoundingClientRect();
    const size=Math.max(rect.width,rect.height);
    ripple.style.width=ripple.style.height=size+'px';
    ripple.style.left=(e.clientX-rect.left-size/2)+'px';
    ripple.style.top=(e.clientY-rect.top-size/2)+'px';
    this.appendChild(ripple);
    setTimeout(()=>ripple.remove(),600);
  });
});

// Wishlist toggle
document.querySelectorAll('.wishlist').forEach(btn=>{
  btn.addEventListener('click',function(e){
    e.stopPropagation();
    this.classList.toggle('active');
    this.innerHTML=this.classList.contains('active')?'<i class="fas fa-heart"></i>':'<i class="far fa-heart"></i>';
  });
});

// Testimonial carousel
const track=document.querySelector('.testimonial-track');
const cards=document.querySelectorAll('.testimonial-card');
let currentSlide=0;
let slidesPerView=3;
function updateSlidesPerView(){
  if(window.innerWidth<=767)slidesPerView=1;
  else if(window.innerWidth<=991)slidesPerView=2;
  else slidesPerView=3;
  goToSlide(Math.min(currentSlide,Math.max(0,cards.length-slidesPerView)));
}
function goToSlide(n){
  currentSlide=n;
  const cardWidth=cards[0].offsetWidth+24;
  track.style.transform=`translateX(-${currentSlide*cardWidth}px)`;
}
document.querySelector('.carousel-prev')?.addEventListener('click',()=>{if(currentSlide>0)goToSlide(currentSlide-1)});
document.querySelector('.carousel-next')?.addEventListener('click',()=>{if(currentSlide<cards.length-slidesPerView)goToSlide(currentSlide+1)});
window.addEventListener('resize',updateSlidesPerView);
updateSlidesPerView();

// Auto-slide testimonials
let autoSlideInterval=setInterval(()=>{
  if(currentSlide<cards.length-slidesPerView)goToSlide(currentSlide+1);
  else goToSlide(0);
},4000);

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',function(e){
    e.preventDefault();
    const target=document.querySelector(this.getAttribute('href'));
    if(target)target.scrollIntoView({behavior:'smooth',block:'start'});
  });
});

// Back to top
document.querySelector('.back-to-top').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

// Navbar active link
const sections=document.querySelectorAll('section[id]');
window.addEventListener('scroll',()=>{
  const scrollPos=window.scrollY+200;
  sections.forEach(section=>{
    const top=section.offsetTop;
    const height=section.offsetHeight;
    const id=section.getAttribute('id');
    const link=document.querySelector(`.nav-link[href="#${id}"]`);
    if(link){
      if(scrollPos>=top&&scrollPos<top+height)link.classList.add('active');
      else link.classList.remove('active');
    }
  });
});

// Contact form
document.getElementById('contactForm')?.addEventListener('submit',function(e){
  e.preventDefault();
  alert('Thank you for your message! We will get back to you soon.');
  this.reset();
});

// Newsletter form
document.querySelector('.newsletter-form')?.addEventListener('submit',function(e){
  e.preventDefault();
  alert('Thank you for subscribing!');
  this.reset();
});
