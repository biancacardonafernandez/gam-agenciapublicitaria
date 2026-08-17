// Interacciones principales: menú, filtros, reveal, progreso y validación
document.addEventListener('DOMContentLoaded',function(){
  // Mobile menu
  const burger = document.getElementById('burger');
  const nav = document.getElementById('navLinks');
  burger && burger.addEventListener('click', ()=>{
    nav.classList.toggle('open');
    burger.classList.toggle('open');
  });

  // Project filters
  const filters = Array.from(document.querySelectorAll('.filter'));
  const projects = Array.from(document.querySelectorAll('.project'));
  filters.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      filters.forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      projects.forEach(p=>{
        const cat = p.dataset.category;
        p.style.display = (f==='all' || cat===f) ? '' : 'none';
      });
    });
  });

  // Reveal on scroll
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting) e.target.classList.add('visible');
    });
  },{threshold:0.12});
  document.querySelectorAll('.card, .project, .step, .hero-content, .cta-box').forEach(el=>{el.classList.add('reveal');io.observe(el)});

  // Animate project progress
  const prog = document.querySelector('.progress');
  if(prog){
    const fill = prog.querySelector('.progress-fill');
    const target = parseInt(prog.dataset.progress,10) || 0;
    setTimeout(()=>{fill.style.width = target + '%'; document.getElementById('progressPercent').textContent = target + '%';},300);
  }

  // Simple form validation + demo submit
  const form = document.getElementById('adviceForm');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const invalid = Array.from(form.querySelectorAll('[required]')).filter(i=>!i.value.trim());
      invalid.forEach(i=>i.classList.add('error'));
      if(invalid.length){
        alert('Por favor completa los campos obligatorios.');
        return;
      }
      // Demo behaviour: simulate send
      alert('Formulario enviado (demo). Nos pondremos en contacto.');
      form.reset();
    });
  }
});
