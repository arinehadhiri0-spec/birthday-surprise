// JavaScript Document
const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("click", function(){
    document.getElementById("questionBox").classList.add("hidden");
    document.getElementById("noOneBox").classList.remove("hidden");
});

// ==== زر العودة للسؤال ====
function backToQuestion(){
    document.getElementById("noOneBox").classList.add("hidden");
    document.getElementById("questionBox").classList.remove("hidden");
}

// ==== زر الإجابة الصحيحة (Surprise) ====
function showSurprise(){
    document.getElementById("questionBox").classList.add("hidden");
    document.getElementById("surpriseBox").classList.remove("hidden");

    // تشغيل الموسيقى
    const song = document.getElementById("birthdaySong");
    if(song){
        song.play();
    }

    // قلوب متحركة
    createHearts();
}

// ==== قلوب متحركة ====
function createHearts(){
    setInterval(()=>{
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "💖";
        heart.style.left = Math.random()*100 + "vw";
        heart.style.fontSize = (Math.random()*20 + 10) + "px";
        document.body.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },5000);
    },300);
}
