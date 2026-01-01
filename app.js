document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(SplitText, CustomEase);

  CustomEase.create("hop", "0.85,0,0.15,1");

  const counterProgress = document.querySelector(".counter h1");
  const counter = { value: 0 };
  const counterTl = gsap.timeline({ delay: 0.5 });
  const overlaytextTl = gsap.timeline({ delay: 0.85 });
  const revealTl = gsap.timeline({ delay: 0.5 });

  const split = new SplitText(".hero-header h1", {
    type: "words",
    wordsClass: "word",
  });

  gsap.to(counter, {
    value: 100,
    duration: 3,
    ease: "power2.out",
    onUpdate: () => {
      counterProgress.textContent = Math.floor(counter.value);
    },
  });
  overlaytextTl.to(".overlay-text",{
    y:"0",
    duration:1,
    ease:"hop"

  })
  .to(".overlay-text",{
    y:"-2rem",
    duration:0.75,
    ease:"hop",
    delay:0.75  
  }).to(".overlay-text",{
    y:"-4rem",
    duration:0.75,
    ease:"hop",
    delay:0.75  
  })
    .to(".overlay-text",{
    y:"-6rem",
    duration:0.75,
    ease:"hop",
    delay:0.75  
  })
  revealTl.to(".img", {
    y: "0",
   opacity: 1,
    duration: 1,
    ease: "power2.out",
    stagger: 0.25,  

}).to(".hero-images",{
    gap:"0.75vw",
    duration:1,
    delay:2,
    ease:"hop"
}).to(".img",{
    scale:1,
    duration:1,
    ease:"hop",
    stagger:0.25
},"<"
).to(".img:not(.hero-img)",{
      clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
      duration:1,
      stagger:0.25,
        ease:"hop"


})
.to(".hero-img",{
    scale:2,
    duration:1,
    ease:"hop"
}).to(".hero-overlay",{
      clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
      duration:1,
        ease:"hop"



}).to(".hero-header h1 .word",{
    y:"0%",
    duration:1,
    ease:"hop",
    stagger:0.25,

},
"-=1")
});
