
const scroll = new LocomotiveScroll({
  el: document.querySelector('#main'),
  multiplier: 1.5
});

scroll.on("#main", ScrollTrigger.update);

ScrollTrigger.scrollerProxy("#main", {
  scrollTop(value) {
    return arguments.length ? scroll.scrollTo(value, 0, 0) : scroll.scroll.instance.scroll.y;
  }, // we don't have to define a scrollLeft because we're only scrolling vertically.
  getBoundingClientRect() {
    return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
  }
});

window.addEventListener("load", function (event) {
  ScrollTrigger.refresh();
});

ScrollTrigger.addEventListener("refresh", () => scroll.update());
ScrollTrigger.refresh();



//Loader animation
let loader = document.querySelector(".loader");


setTimeout(() => {
  gsap.to(loader, {
    y: "100%",
    duration: 0.5,
  })
  // When hiding the loader
  document.body.classList.remove('no-scroll');
}, 2000);

// When showing the loader
document.body.classList.add('no-scroll');

// Forest text animation
let li = document.querySelectorAll(".text-3d ul li");


li[0].style.zIndex = "5"
li[1].style.zIndex = "4"
li[2].style.zIndex = "3"
li[3].style.zIndex = "2"
li[4].style.zIndex = "1"


//Strom animation
let ssImg1 = document.querySelector("#ssImg1");
let ssImg2 = document.querySelector("#ssImg2");
let ssImg3 = document.querySelector("#ssImg3");
let rsImg2 = document.querySelector("#rsImg2");
let rsImg3 = document.querySelector("#rsImg3");
let rsImg4 = document.querySelector("#rsImg4");
let rsImg5 = document.querySelector("#rsImg5");
let fsImg2 = document.querySelector("#fsImg2");
let fsImg3 = document.querySelector("#fsImg3");

gsap.to(ssImg1, {
  bottom: "7vw",
  left: "100vw",
  rotation: "180deg",
  duration: 1.5,
  delay: 5.5,
})


gsap.to(ssImg2, {
  bottom: "6.5vw",
  left: "100vw",
  rotation: "180deg",
  duration: 1.5,
  delay: 5.2
})
gsap.to(ssImg3, {
  bottom: "15vw",
  left: "100vw",
  rotation: "180deg",
  duration: 1.5,
  delay: 5.7
})

gsap.to(rsImg2, {
  bottom: "15vw",
  left: "100vw",
  rotation: "180deg",
  duration: 1.5,
  delay: 5.2
})
gsap.to(rsImg3, {
  bottom: "19vw",
  left: "100vw",
  rotation: "180deg",
  duration: 1.5,
  delay: 4.9
})
gsap.to(rsImg4, {
  bottom: "15vw",
  left: "100vw",
  rotation: "180deg",
  duration: 1.5,
  delay: 5.1
})
gsap.to(rsImg5, {
  bottom: "15vw",
  left: "100vw",
  rotation: "180deg",
  duration: 1.5,
  delay: 4.9
})
gsap.to(fsImg2, {
  bottom: "15vw",
  left: "100vw",
  rotation: "180deg",
  duration: 1.5,
  delay: 4.9
})
gsap.to(fsImg3, {
  bottom: "15vw",
  left: "100vw",
  rotation: "180deg",
  duration: 1.5,
  delay: 4.8
})



// Raining Clouds Animation
let cm1 = document.querySelectorAll("#cm1")
let cm2 = document.querySelector("#cm2")
let cm3 = document.querySelectorAll("#cm3")
gsap.from(cm1, {
  left: "-100vw",
  duration: 1.5,
  delay: 7
})
gsap.to(cm1, {
  left: "-100vw",
  duration: 3.5,
  delay: 14.7
})

gsap.from(cm2, {
  top: "-100vw",
  duration: 1.5,
  delay: 7
})
gsap.to(cm2, {
  top: "-100vw",
  duration: 3.5,
  delay: 14.7
})
gsap.from(cm3, {
  right: "-100vw",
  duration: 1.5,
  delay: 7
})
gsap.to(cm3, {
  right: "-100vw",
  duration: 3.5,
  delay: 14.7
})


setTimeout(() => {
  var cloud = document.querySelectorAll(".cloud");
  for (let i = 0; i < cloud.length; i++) {
    let rain = () => {
      let e = document.createElement('div');
      let left = Math.floor(Math.random() * 310)
      let duration = Math.random() * 0.5;

      e.classList.add("drop");
      cloud[i].appendChild(e);
      e.style.left = left + "px"
      e.style.animationDuration = 1 + duration + "s"
      setTimeout(() => {
        cloud[i].removeChild(e)
      }, 4000)
    };
    setInterval(() => {
      rain()
    }, 40)
  }
}, 8800);

let allSummerImg = document.querySelectorAll(".summerImg");
gsap.to(allSummerImg, {
  opacity: 0,
  duration: 15,
  delay: 10
});

let img = document.querySelectorAll("#img");
let fImg = document.querySelectorAll(".fimg");
let rImg1 = document.querySelector(".rimg1");
let rImg2 = document.querySelectorAll(".rimg2");
let rImg3 = document.querySelector(".rimg3");
gsap.to(img, {
  width: "7vw",
  height: "7vw",
  opacity: 1,
  duration: 2.5,
  delay: 10
})
gsap.to(fImg, {
  width: "1.7vw",
  height: "1.7vw",
  opacity: 1,
  duration: 2.5,
  delay: 10
})
gsap.to(rImg1, {
  width: "10vw",
  height: "10vw",
  opacity: 1,
  duration: 2.5,
  delay: 10
})
gsap.to(rImg2, {
  width: "3vw",
  height: "3vw",
  opacity: 1,
  duration: 2.5,
  delay: 10
})
gsap.to(rImg3, {
  width: "2vw",
  height: "2vw",
  opacity: 1,
  duration: 2.5,
  delay: 10
})



//page-2 animation
let tree = document.querySelector("#tree")
let page2 = document.querySelector(".page-2")

gsap.to(tree, {
  left: "-400px",
  duration: 1.2,
  delay: 0.4,
  scrollTrigger: {
    trigger: tree,
    scroller: "#main",
    start: "top 23%",
  }
})

let paragraphPart = document.querySelector(".paragraph-part")
gsap.to(paragraphPart, {
  right: "2.5vw",
  duration: 1.2,
  delay: 0.3,
  scrollTrigger: {
    trigger: paragraphPart,
    scroller: "#main",
    start: "top 23%",
  }
})

let paragraph = document.querySelector("p");
gsap.to(paragraph, {
  opacity: 1,
  delay: 1.2,
  duration: 2,
  scrollTrigger: {
    trigger: paragraphPart,
    scroller: "#main",
    start: "top 23%",
  }
})

let heading = document.querySelector(".paragraph-part h2");
gsap.from(heading, {
  y: -75,
  duration: 1.5,
  delay: 1.2,
  scrollTrigger: {
    trigger: paragraphPart,
    scroller: "#main",
    start: "top 23%",
  }
})


//page-3 animation
let mapBox = document.querySelectorAll(".mapBox img")
mapBox.forEach(mapHover = (mapBoxImg) => {
  const hover = gsap.to(mapBoxImg, {
    scale: 12,
    opacity: 0,
    duration: 0.9,
    paused: true,
    ease: "linear"
  });
  mapBoxImg.addEventListener("mouseenter", () => hover.play())
  mapBoxImg.addEventListener("mouseleave", () => hover.reverse())
});




var buttons = document.querySelectorAll(".bottom-box button");
var dot1 = document.querySelector(".dot1")
var dot2 = document.querySelector(".dot2")
var arrowLeft = document.querySelector("#arrow-left")
var arrowRight = document.querySelector("#arrow-right")


buttons.forEach(btn = (b) => {
  b.addEventListener("mousedown", () => {
    if (b.id === "leftB") {
      dot1.style.scale = 0.2
      arrowLeft.style.display = "none"
    } else {
      dot2.style.scale = 0.2
      arrowRight.style.display = "none"
    }
  })
})
buttons.forEach(btn = (b) => {
  b.addEventListener("mouseup", () => {
    if (b.id === "leftB") {
      dot1.style.scale = 1
      arrowLeft.style.display = "block"
    } else {
      dot2.style.scale = 1
      arrowRight.style.display = "block"
    }

  })
})



// page-3 swiper animation
let swiper = document.querySelector(".mySwiper");
let swipers = document.querySelectorAll(".typeOfForest");
let leftB = document.querySelector("#leftB")
let rightB = document.querySelector("#rightB")


var slideIndex = 0;
swipers[slideIndex].classList.add("active");
leftB.addEventListener("click", leftSwiper = () => {
  swipers[slideIndex].classList.remove("active");
  slideIndex = (slideIndex === 0) ? swipers.length - 1 : slideIndex - 1;
  swipers[slideIndex].classList.add("active");
  swiper.style.transform = `translateX(-${slideIndex * 100}%)`;
});


rightB.addEventListener("click", rightSwiper = () => {
  swipers[slideIndex].classList.remove("active");
  slideIndex = (slideIndex === swipers.length - 1) ? 0 : slideIndex + 1;
  swipers[slideIndex].classList.add("active");
  swiper.style.transform = `translateX(-${slideIndex * 100}%)`;
}
);


// page-4 text animation
let fase1 = document.querySelectorAll(".fase-1")
let importance = document.querySelectorAll(".fase-1 #textuppart h1")
let of = document.querySelector(".fase-1 #of");
let faseForest = document.querySelector(".fase-1 #forest");
let leftCircleBox = document.querySelector(".page-4 .left-circle-box")
let leftCircle = document.querySelector("#left-circle")
let rightCircleBox = document.querySelector(".page-4 .right-circle-box")
let rightCircle = document.querySelector("#right-circle")
let treeBox = document.querySelector(".page-4 .tree-box")
var circles = document.querySelectorAll(".page-4 .circle")
var leftHalfBox = document.querySelector(".blind-box .left-half-box")
var blindBox = document.querySelector(".blind-box")
var tree1 = document.querySelector(".tree-box .tree1 img")
var tree2 = document.querySelector(".tree-box .tree2 img")


// page-4 text and circle animation
gsap.from(importance[0], {
  x: -800,
  duration: 1.5,
  scrollTrigger: {
    trigger: importance[0],
    scroller: "#main",
    start: "top 82%",
    end: "top 50%",
    scrub: 2
  }
})
gsap.from(importance[1], {
  x: 800,
  duration: 1.5,
  scrollTrigger: {
    trigger: importance[1],
    scroller: "#main",
    start: "top 82%",
    end: "top 50%",
    scrub: 2
  }
})
gsap.to(of, {
  scale: 1,
  duration: 1.5,
  scrollTrigger: {
    trigger: of,
    scroller: "#main",
    start: "top 82%",
    end: "top 50%",
    scrub: 2
  }
})
gsap.from(faseForest, {
  y: 100,
  duration: 1.5,
  scrollTrigger: {
    trigger: faseForest,
    scroller: "#main",
    start: "top 100%",
    end: "top 90%",
    scrub: 2
  }
})

gsap.to(fase1, {
  scale: 3,
  opacity: 0,
  duration: 1.5,
  delay: 1,
  scrollTrigger: {
    trigger: fase1,
    scroller: "#main",
    start: "top 15%",
  },
  display: "none"
})

gsap.to(leftCircleBox, {
  display: "block",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  left: "-2%",
  opacity: 1,
  duration: 3,
  delay: 2.1,
  scrollTrigger: {
    trigger: leftCircleBox,
    scroller: "#main",
    start: "top 18.5%",
  },
})


gsap.to(rightCircleBox, {
  display: "block",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  right: "0%",
  opacity: 1,
  duration: 3,
  delay: 2.1,
  scrollTrigger: {
    trigger: rightCircleBox,
    scroller: "#main",
    start: "top 18.5%",
  },
})


gsap.to(treeBox, {
  display: "block",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  opacity: 1,
  duration: 2.5,
  delay: 2.5,
  scrollTrigger: {
    trigger: treeBox,
    scroller: "#main",
    start: "top 26%",
  },
})


// page-4 tree animation
circles.forEach(element => {

  let timeoutId
  element.myFunction1 = function () {

    if (element.id === "left-circle") {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(function () {
        blindBox.id = "true"
        checkToLTF()

        tree1.classList.add("drop-filter1")

        circles[0].style.boxShadow = "rgba(245, 242, 242, 0.92) 0px 3px 15px"
        circles[0].style.filter = "blur(0px)"
        for (let i = 0; i < circles.length; i++) {
          const element = circles[i];
          circles[i].style.display = ""
        }
      }, 100);
    } else if (element.id === "right-circle") {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(function () {
        blindBox.id = "true"
        checkToRTF()

        tree2.classList.add("drop-filter2")
        circles[1].style.boxShadow = "rgba(245, 242, 242, 0.92) 0px 3px 15px"
        circles[1].style.filter = "blur(0px)"
      }, 100);
    } else {
      console.log("error")
    }
  };

  element.myFunction2 = function () {

    if (element.id === "left-circle") {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(function () {
        circles[0].style.boxShadow = "rgba(0, 0, 0, 0.811) 0px 3px 15px"
        circles[0].style.filter = "blur(2px)"
        blindBox.id = "false"
        checkToLTF()

        tree1.classList.remove("drop-filter1")

      }, 100);
    } else if (element.id === "right-circle") {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(function () {
        blindBox.id = "false"
        checkToRTF()

        tree2.classList.remove("drop-filter2")
        circles[1].style.boxShadow = "rgba(0, 0, 0, 0.811) 0px 3px 15px"
        circles[1].style.filter = "blur(2px)"
      }, 100);
    } else {
      console.log("error")
    }
  };

  element.addEventListener('mouseover', element.myFunction1);
  element.addEventListener('mouseout', element.myFunction2);

  var checkToLTF = () => {
    if (blindBox.id === "true") {
      gsap.to(blindBox, {
        opacity: 0,
        duration: 0.3
      })
    } else {
      gsap.to(blindBox, {
        opacity: 1,
        duration: 0.3
      })
    }
  };
  var checkToRTF = () => {
    if (blindBox.id === "true") {
      gsap.to(leftHalfBox, {
        opacity: 1,
        duration: 0.3,
      })
    } else {
      gsap.to(leftHalfBox, {
        opacity: 0,
        duration: 0.3,
      })
    }
  };

});


// page-5 animation
let footerIcons = document.querySelectorAll(".right-footer .lower-part i")

footerIcons.forEach(fIcons => {
  fIcons.myFunction1 = function () {

    if (fIcons.id === "ins") {
      footerIcons[0].classList.remove("ri-instagram-line")
      footerIcons[0].classList.add("ri-instagram-fill")
      footerIcons[0].style.fontSize = "2rem"
    } else if (fIcons.id === "fec") {
      footerIcons[1].classList.remove("ri-facebook-line")
      footerIcons[1].classList.add("ri-facebook-fill")
      footerIcons[1].style.fontSize = "2rem"
    } else if (fIcons.id === "twi") {
      footerIcons[2].classList.remove("ri-twitter-x-line")
      footerIcons[2].classList.add("ri-twitter-x-fill")
      footerIcons[2].style.fontSize = "2rem"
    } else {
      footerIcons[3].classList.remove("ri-linkedin-line")
      footerIcons[3].classList.add("ri-linkedin-fill")
      footerIcons[3].style.fontSize = "2rem"
    }
  };


  fIcons.myFunction2 = function () {
    if (fIcons.id === "ins") {
      footerIcons[0].classList.add("ri-instagram-line")
      footerIcons[0].classList.remove("ri-instagram-fill")
      footerIcons[0].style.fontSize = "1.6rem"
    } else if (fIcons.id === "fec") {
      footerIcons[1].classList.add("ri-facebook-line")
      footerIcons[1].classList.remove("ri-facebook-fill")
      footerIcons[1].style.fontSize = "1.6rem"
    }
    else if (fIcons.id === "twi") {
      footerIcons[2].classList.add("ri-twitter-x-line")
      footerIcons[2].classList.remove("ri-twitter-x-fill")
      footerIcons[2].style.fontSize = "1.6rem"
    } else {
      footerIcons[3].classList.add("ri-linkedin-line")
      footerIcons[3].classList.remove("ri-linkedin-fill")
      footerIcons[3].style.fontSize = "1.6rem"
    }

  };



  fIcons.addEventListener('mouseover', fIcons.myFunction1);
  fIcons.addEventListener('mouseout', fIcons.myFunction2);


});




























