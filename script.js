Shery.mouseFollower();
Shery.makeMagnet("#magnet");
Shery.hoverWithMediaCircle(".big_text_page1 li", {videos:["./video1.mp4" , "./video2.mp4"]});
Shery.hoverWithMediaCircle(".left_container_page4 img", {videos:["./video1.mp4" , "./video2.mp4"]});
Shery.hoverWithMediaCircle(".right_container_page4 img", {videos:["./video1.mp4" , "./video2.mp4"]});
Shery.hoverWithMediaCircle(".text_cuberto", {videos:["./video1.mp4" , "./video2.mp4"]});
//this is for the gsap
// gsap.from("nav",{
//     x:-30,
//     duration: 0.8,
//     opacity:0,
//     // Stagger:0.4,
//     // delay:0.001
//     Stagger: 0.2,
    
// }) 
gsap.from(".container nav img",{
    x:-30,
    duration: 0.8,
    opacity:0.03,
    
    
}) 
gsap.from(".container nav li",{
    // x:-30,
    duration: 0.8,
    opacity:0.03,
    stagger:0.3,
    delay:0.2,
    
    
}) 
gsap.from(".container nav i",{
    y:-30,
    duration: 0.8,
    opacity:0.03,
    
    
}) 
gsap.from(".text_container_page1",{
    y:30,
    duration: 0.9,
    opacity:0.03,
    
    
}) 
gsap.from(".text_container_page2",{
    // y:30,
    duration: 1.2,
    opacity:0.03,
    stagger:0.09,
    
    
}) 
gsap.from(".video_page3",{
    y:-80,
    duration: 3,
    opacity:0,
    stagger:0.09,
    scrollTrigger:{
        trigger:".video_page3",
        scroller:"body",
        // markers:true,
        scrub:2,
        start: "top 90%",
        end: "top -60%",
    }
    
    
}) 
gsap.from(".video_page_right",{
    y:-80,
    duration: 3,
    opacity:0,
    stagger:0.09,
    scrollTrigger:{
        trigger:".video_page_right",
        scroller:"body",
        // markers:true,
        scrub:2,
    }
    
    
}) 
gsap.from(".video_page4_left",{
    y:-80,
    duration: 3,
    opacity:0,
    stagger:0.09,
    scrollTrigger:{
        trigger:".video_page4_left",
        scroller:"body",
        // markers:true,
        scrub:2,
    }
    
    
}) 
gsap.from(".page4_container",{
    y:80,
    duration: 3,
    opacity:0,
    stagger:0.09,
    scrollTrigger:{
        trigger:".page4_container",
        scroller:"body",
        // markers:true,
        scrub:2,
        start: "top 90%",
        end: "top -60%,                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 0%",
    }
    
    
}) 
