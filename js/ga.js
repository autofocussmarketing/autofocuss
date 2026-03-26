
document.addEventListener("DOMContentLoaded", function () {
  const selectors = [
    ".cookie-popup",
    ".cookie-banner",
    ".cookie-text-popup",
    ".cookie-popup-two",
  ]; // Add all popup wrapper classes

  selectors.forEach((selector) => {
    const popups = document.querySelectorAll(selector);

    popups.forEach((popup) => {
      const acceptBtn = popup.querySelector(".accept");
      const declineBtn = popup.querySelector(".decline");
      const closeBtn = popup.querySelector(".close-btn");

      const closePopup = () => {
        popup.style.display = "none";
      };

      if (acceptBtn) acceptBtn.addEventListener("click", closePopup);
      if (declineBtn) declineBtn.addEventListener("click", closePopup);
      if (closeBtn) closeBtn.addEventListener("click", closePopup);
    });
  });
});

$(document).ready(function () {
  $(".slider-container").slick({
    dots: false,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    prevArrow: ".left-nav-btn",
    nextArrow: ".right-nav-btn",
    responsive: [
      // {
      //   breakpoint: 1100,
      //   settings: {
      //     centerMode: true,
      //     slidesToShow: 2,
      //   },
      // },
      {
        breakpoint: 1290,
        settings: {
          centerMode:true,
          slidesToShow: 2.1,
          
        },
      },
      {
        breakpoint:1200,
        settings: {
        },
      },
      {
        breakpoint: 600,
        settings: {
          centerMode:true,
          slidesToShow:1,
          
        },
      },
    ],
  });
});

$(document).ready(function () {
  $(".expertise-slider").slick({
    dots: false,
    arrows: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3.5,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 3000,
    prevArrow: ".left-nav-btn",
    nextArrow: ".right-nav-btn",
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 2.3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow:1.1,
          
        },
      },
    ],
  });
});

document.querySelectorAll(".accordion-title").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".accordion-item"); // Find the parent accordion item

    // If the clicked item is already active, we'll close it
    // Otherwise, close all and open this one
    const isCurrentlyActive = item.classList.contains("active");

    // First, close ALL items and remove active from ALL titles
    document.querySelectorAll(".accordion-item").forEach((el) => {
      el.classList.remove("active");
    });

    // document.querySelectorAll(".accordion-title").forEach((el) => {
    //   el.classList.remove("active");
    // });

    // If it wasn't already active, now open the clicked one
    if (!isCurrentlyActive) {
      item.classList.add("active");
     // button.classList.add("active");
    }
    // If it was active, we just closed it — nothing more to do
  });
});

const openMenuBtn = document.getElementById("open-menu");
const closeMenuBtn = document.getElementById("close-menu");
const megaMenu = document.getElementById("mega-menu");
const overlay = document.getElementById("overlay");

// ---- OPEN mega menu ----
openMenuBtn.addEventListener("click", () => {
  megaMenu.classList.add("open");
  overlay.classList.add("show");
  document.body.classList.add('m-open')
});

// ---- CLOSE mega menu (button click) ----
closeMenuBtn.addEventListener("click", () => {
  megaMenu.classList.remove("open");
  overlay.classList.remove("show");
    document.body.classList.remove('m-open')
});

// ---- CLOSE when overlay is clicked ----
overlay.addEventListener("click", () => {
  megaMenu.classList.remove("open");
  overlay.classList.remove("show");
});

// ---- OPTIONAL: Close menu when any link inside mega menu is clicked ----
document.querySelectorAll("#mega-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    megaMenu.classList.remove("open");
    overlay.classList.remove("show");
  });
});

// Accordion functionality
document.querySelectorAll(".submenu-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const submenu = button.nextElementSibling;
    submenu.classList.toggle("open-submenu");
    button.classList.toggle("active");
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const values = document.querySelectorAll(".value-content");
  const navItems = document.querySelectorAll(".inspire-nav span");
  const upBtn = document.querySelector(".value-controls .up");
  const downBtn = document.querySelector(".value-controls .down");

  if(!upBtn){
    return;
  }

  let currentIndex = 0;

  function showValue(index) {
    values.forEach((v, i) => {
      v.classList.toggle("active", i === index);
    });
    navItems.forEach((n, i) => {
      n.classList.toggle("active", i === index);
    });
  }

  upBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + values.length) % values.length;
    showValue(currentIndex);
  });

  downBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % values.length;
    showValue(currentIndex);
  });

  showValue(currentIndex);
});

const cards = document.querySelectorAll('.engagement-card');
cards.forEach(card => {
  card.addEventListener('click', () => {
    const isActive = card.classList.contains('en-card-active');
    cards.forEach(c => c.classList.remove('en-card-active'));
    if (!isActive) {
      card.classList.add('en-card-active');
    }
  });
});

const BC = {
  init:function(){
    gsap.registerPlugin(ScrollTrigger);
  },
  stickyScroll:function(){
      const header = document.querySelector("body > header");
      let lastScrollPosition = 0;
      window.addEventListener("scroll", () => {
        if(!header){
          return;
        }
        let currentScrollPosition = window.pageYOffset;
        //console.log(currentScrollPosition - lastScrollPosition);
        
        if ((currentScrollPosition - lastScrollPosition > 0) && currentScrollPosition > 10) {
          header.classList.add("bc-hide");
        } else {
          header.classList.remove("bc-hide");
        }
        
        
        if (currentScrollPosition > 50) {
          header.classList.add("bc-show-bg");
        } else {
          header.classList.remove("bc-show-bg");
        }
        lastScrollPosition = currentScrollPosition;
      });
  },
  aos:function(){
    AOS.init({
      duration: 800,   // animation duration
      easing: "ease-out-quart",
      once: true       // animate only once
    });
  },
  loco:function(){
    const scrolls = new LocomotiveScroll({
        el: document.querySelector('[data-scroll-container]'),
        smooth:false
    });
  },
  maskServiceCards:function(){
    let sInner = document.querySelectorAll('.s-card-inner');
    sInner.forEach(el=>{
      el.insertAdjacentHTML('beforeend','<div class="mask-overlay"></div>');
    });
  },
  lenis:function(){
    window.l = new Lenis({
        autoRaf: false,
        duration: 1, // Animation duration (seconds)
        //easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Easing function
        smooth: window.innerWidth > 1300, // Enable smooth scrolling
    });

   const track = document.querySelectorAll('.ga-mt')
    let x = 0
    const speedFactor = 0.25 // adjust horizontal speed

    function raf(time) {
      window.l.raf(time)

      // absolute scroll value (smoothed)
      const scroll = window.l.scroll

      // map vertical scroll → horizontal movement
      x = scroll * speedFactor

      // seamless looping
     

      track.forEach(e=>{

        const dir = e.dataset.direction  == 'reverse' ? -1 : 1
        const width = e.scrollWidth / 3

        const x = (scroll * speedFactor * dir) % width

        e.style.transform = `translate3d(${-x}px, 0, 0)`
      })

      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

  },
  scrollPath:function(){
   // gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);
    gsap.to(".what-we-do-section", {
      "--reveal": "0%",
      ease: "none",
      scrollTrigger: {
        trigger: ".what-we-do-section",
        start: "top center",
        end: "bottom 90%",
        scrub: 0.9,
        //duration:100,
        //markers: true,
        invalidateOnRefresh: true
      }
    });

  },
  exCards:function(){
    let cards = document.querySelectorAll('.expertise-card');
    cards.forEach(el=>{el.addEventListener('click',(e)=>e.preventDefault())});
  },
  cardsPinning:function(){
      const cards = gsap.utils.toArray('.ga-home  .project-card')
      const wrapper = document.querySelector('.ga-home  .card-stack')
      if(!wrapper){
        return;
      }

      const animation = gsap.timeline()

      cards.forEach((card, i) => {
        const angle = gsap.utils.random(1, 6)
        const rot = i % 2 === 0 ? -angle : angle

        card.dataset.rot = rot
        gsap.set(card, { rotation: rot })
      })


      function initCards(){
        animation.clear()
        cardHeight = cards[0].offsetHeight
       // console.log("initCards()", cardHeight)
        cards.forEach((card, index) => {
          if(index > 0){
          //increment y value of each card by cardHeight
            gsap.set(card, {y:index * cardHeight})
          //animate each card back to 0 (for stacking)
            animation.to(card, {y:0, duration:index*0.5, ease:"none"},0)
          
          }
        })
      }

      initCards()

      function st(){
         if(window.innerWidth < 600){
          return  "top top";
        }

        if(window.innerWidth < 1200){
          return "top 2%";      
        }
        if(window.innerWidth < 1390){
          return "top top";      
        }
        return "top 10%";
      }

      function sws(){
        if(window.innerWidth < 600){
          return  ".featured-projects";
        }

        if(window.innerWidth < 1200){
               return  ".featured-projects";
        }
        if(window.innerWidth < 1390){
          return  ".card-stack";
        }
        return ".card-stack";  
      }

      ScrollTrigger.create({
        trigger:sws(),
        start:st,
        pin:true,
        end:()=>`+=${(cards.length * cards[0].offsetHeight) + wrapper.offsetHeight}`,
        scrub:true,
        animation:animation,
        anticipatePin: 0.1,
        markers:false,
        invalidateOnRefresh:false
      })

      ScrollTrigger.addEventListener("refreshInit", initCards)




  },
  scardsPinning:function(){
    
  },
  pathBlocks:function(){
    let p = document.querySelectorAll('.path-card .plus');
    p.forEach(el=>{
      console.log(el);
      el.addEventListener('click',function(){
        el.closest('.path-card').classList.toggle('active');
      })
    })
  },
  wwdPath:function(){
    const section = document.querySelector(".what-we-do-section .workflow");
    if(!section){
      return;
    }
    const path = document.querySelector(".path-after");

   

    // total length of the path
    const length = path.getTotalLength();

    // prepare stroke reveal
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: -length // fully hidden
    });

    // link stroke reveal to section visibility
    gsap.to(path, {
      strokeDashoffset: 0,
      ease: "none",
      markers:true,
      scrollTrigger: {
        trigger: section,
        start: "top bottom",   // section enters viewport
        end: "98% bottom",     // section leaves viewport
        scrub: true,
       // markers:true
      }
    });
  },
  horwwdPath:function(){
    document.querySelectorAll("[hor-section]").forEach((section, sectionIndex) => {
      const svgs = section.querySelectorAll(".ho-svg");
    
      svgs.forEach((svg, svgIndex) => {
        const afterPath = svg.querySelector(".ho-svg-after");
    
        // Create <defs> if missing
        let defs = svg.querySelector("defs");
        if (!defs) {
          defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
          svg.prepend(defs);
        }
    
        // Unique mask id
        const maskId = `ho-mask-${sectionIndex}-${svgIndex}`;
    
        // Create mask
        const mask = document.createElementNS("http://www.w3.org/2000/svg", "mask");
        mask.setAttribute("id", maskId);
    
        // Mask rect
        const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        rect.setAttribute("x", "0");
        rect.setAttribute("y", "0");
        rect.setAttribute("width", "100%");
        rect.setAttribute("height", "100%");
        rect.setAttribute("fill", "white");
        rect.style.transformOrigin = "left center";
        rect.style.transform = "scaleX(0)";
    
        mask.appendChild(rect);
        defs.appendChild(mask);
    
        // Apply mask
        afterPath.setAttribute("mask", `url(#${maskId})`);
    
        // Scroll-triggered animation
        gsap.to(rect, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "+=50%", 
            scrub: true,
            //markers:true
          }
        });
      });
    });
  },
  tlScroll:function(){
    //gsap.registerPlugin(ScrollTrigger);

    const container = document.querySelector(".product-timeline__container");
    if(!container){
      return;
    }
    const dot = container.querySelector(".pt-dot");

    ScrollTrigger.create({
      trigger: container,
      start: "top bottom",   // container enters viewport
      end: "bottom top",     // container leaves viewport
      scrub: true,
      onUpdate: self => {
        const containerHeight = container.offsetHeight;
        const dotHeight = dot.offsetHeight;

        // progress (0 → 1) mapped to vertical travel
        const maxY = containerHeight - dotHeight;
        const y = self.progress * maxY;

        gsap.set(dot, { y });
      }
    });

  },
  thankYouOpen:function(){
    $('.thanks-container').addClass('active');
    const svg = document.querySelector(".thank-svg");
    const heartPath = svg.querySelector(".h-path"); // the heart

    const length = heartPath.getTotalLength();

    // Hide the stroke completely
    gsap.set(heartPath, {
      strokeDasharray: length,
      strokeDashoffset: length,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    });

    // Draw the heart
    gsap.to(heartPath, {
      strokeDashoffset: 0,
      duration: 2,
      ease: "none" // constant drawing speed = pen effect
    });


  },
  footerMask:function(){
    const footer = document.querySelector(".footer");

    window.l.on("scroll", ({ scroll, limit }) => {
      const isAtBottom = scroll >= limit - 2; // small tolerance

      footer.classList.toggle("is-active", isAtBottom);
    });

  }
}

document.addEventListener("DOMContentLoaded", function () {
  BC.init();
  BC.aos();
  BC.stickyScroll();
  BC.scrollPath();

  BC.loco();
  BC.maskServiceCards();
  BC.lenis();
  BC.cardsPinning();
  BC.pathBlocks();
  BC.exCards();
  BC.wwdPath();
  BC.horwwdPath();
  BC.tlScroll();
  //BC.thankYouOpen();
  BC.footerMask();
  setTimeout(function(){window.dispatchEvent(new Event('resize'));},1000);
});