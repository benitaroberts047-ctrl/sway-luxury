
    // Cursor
    const cursor = document.getElementById('cursor'), ring = document.getElementById('cursorRing');
    let mx=0,my=0,rx=0,ry=0;
    document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;});
    (function a(){cursor.style.left=mx+'px';cursor.style.top=my+'px';rx+=(mx-rx)*0.12;ry+=(my-ry)*0.12;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(a);})();
    document.querySelectorAll('a,button,.faq-item,.contact-info-item,.file-attach,input,textarea,select').forEach(el=>{
      el.addEventListener('mouseenter',()=>{ring.style.transform='translate(-50%,-50%) scale(1.8)';ring.style.opacity='0.35';});
      el.addEventListener('mouseleave',()=>{ring.style.transform='translate(-50%,-50%) scale(1)';ring.style.opacity='0.6';});
    });

    // Nav scroll
    const nav=document.getElementById('mainNav');
    window.addEventListener('scroll',()=>{nav.classList.toggle('scrolled',window.scrollY>60);});

    // Counters
    updateNavCounters();

    // Marquee
    const items=['Contact Us','Bespoke Orders','Sway Luxury','Private Styling','Atelier Lagos','Atelier Paris','White Glove Service','Global Concierge'];
    const track=document.getElementById('marqueeTrack');
    const html=items.map(i=>`<span class="marquee-item">${i}</span><span class="marquee-item" style="color:rgba(255,255,255,0.3);padding:0 15px;">·</span>`).join('');
    track.innerHTML=html+html;

    // Tabs
    document.querySelectorAll('.enquiry-tab').forEach(tab=>{
      tab.addEventListener('click',()=>{
        document.querySelectorAll('.enquiry-tab').forEach(t=>t.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById('enquiryType').value=tab.dataset.tab;
        const ph={general:'Tell us how we can assist you…',bespoke:'Describe your bespoke commission — occasion, silhouette, timeline…',styling:'Tell us about your styling needs — event, wardrobe, or lookbook…',press:"Your publication, deadlines, and what you're working on…",wholesale:'Your business, territory, and wholesale requirements…'};
        document.getElementById('message').placeholder=ph[tab.dataset.tab]||ph.general;
      });
    });

    // Char counter
    const msgArea=document.getElementById('message'),charCount=document.getElementById('charCount');
    msgArea.addEventListener('input',()=>{charCount.textContent=`${msgArea.value.length} / 600`;charCount.style.color=msgArea.value.length>550?'var(--crimson-accent)':'var(--gray-light)';});

    // File
    document.getElementById('fileInput').addEventListener('change',function(){
      const f=this.files[0],l=document.querySelector('.file-attach-text');
      l.innerHTML=f?`<span>${f.name}</span> — ${(f.size/1024).toFixed(0)} KB`:`<span>Attach a reference image</span> — optional, max 5MB`;
    });

    // Submit
    document.getElementById('contactForm').addEventListener('submit',function(e){
      e.preventDefault();
      let valid=true;
      ['firstName','lastName','email','message'].forEach(id=>{const el=document.getElementById(id);if(!el.value.trim()){el.style.borderBottomColor='var(--crimson-accent)';valid=false;}else{el.style.borderBottomColor='';}});
      if(!document.getElementById('consent').checked)valid=false;
      if(!valid)return;
      const btn=document.getElementById('submitBtn');
      btn.innerHTML='<span>Sending…</span>';btn.disabled=true;
      setTimeout(()=>{
        document.getElementById('successRef').textContent='REF: SWY-'+Math.floor(100000+Math.random()*900000);
        document.getElementById('contactForm').style.display='none';
        document.getElementById('formSuccess').style.display='flex';
        document.querySelector('.form-header').style.opacity='0.3';
        document.querySelectorAll('.enquiry-tabs,.form-header').forEach(el=>el.style.pointerEvents='none');
      },1600);
    });

    // Reveal
    const reveals=document.querySelectorAll('.reveal');
    const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}});},{threshold:0.1});
    reveals.forEach(el=>observer.observe(el));
