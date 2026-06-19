// =================================
// ⚔️ SHADOW SYSTEM FINAL CORE
// =================================


// CLEAN START DATA

let level = Number(localStorage.getItem("SS_level")) || 1;

let intExp = Number(localStorage.getItem("SS_int")) || 0;

let phyExp = Number(localStorage.getItem("SS_phy")) || 0;

let dailyExp = Number(localStorage.getItem("SS_daily")) || 0;

let streak = Number(localStorage.getItem("SS_streak")) || 0;


let lastInt =
localStorage.getItem("SS_lastInt") || "";

let lastPhy =
localStorage.getItem("SS_lastPhy") || "";

let lastDaily =
localStorage.getItem("SS_lastDaily") || "";




// DATE

function getDate(){

    let d = new Date();

    return d.getFullYear()
    + "-"
    + (d.getMonth()+1)
    + "-"
    + d.getDate();

}




// EXP REQUIRED

function needEXP(){

    return level * level * 100;

}




// RANK

function getRank(){


    if(level >= 100)
        return "👑 SHADOW MONARCH";


    if(level >= 99)
        return "S";


    if(level >= 71)
        return "A";


    if(level >= 51)
        return "B";


    if(level >= 31)
        return "C";


    if(level >= 11)
        return "D";


    return "E";

}



// SAVE

function save(){


localStorage.setItem("SS_level",level);

localStorage.setItem("SS_int",intExp);

localStorage.setItem("SS_phy",phyExp);

localStorage.setItem("SS_daily",dailyExp);

localStorage.setItem("SS_streak",streak);


localStorage.setItem("SS_lastInt",lastInt);

localStorage.setItem("SS_lastPhy",lastPhy);

localStorage.setItem("SS_lastDaily",lastDaily);


}



// LEVEL CHECK

function checkLevel(){


let total =
intExp + phyExp + dailyExp;



while(total >= needEXP()){


level++;


document.getElementById("report").innerHTML =

"⚔️ LEVEL UP!<br>"

+

"NEW LEVEL: "

+

level;



total -= needEXP();


}


}





// UPDATE

function update(){


document.getElementById("level").innerText =
level;


document.getElementById("rank").innerText =
getRank();


document.getElementById("streak").innerText =
streak;


document.getElementById("intExp").innerText =
intExp;


document.getElementById("phyExp").innerText =
phyExp;


document.getElementById("totalExp").innerText =

intExp + phyExp + dailyExp;



// EVOLUTION

let progress =

Math.floor(

(streak / 100) * 100

);



if(progress > 100)
progress = 100;



document.getElementById("evolution").innerText =

progress + "%";



save();


}





// 🧠 INTELLIGENCE

function claimInt(){


let today=getDate();



if(lastInt === today){


document.getElementById("report").innerHTML =

"⚠️ Intelligence already completed today";


return;


}



let chess =
document.getElementById("chess").checked;


let book =
document.getElementById("book").checked;


let coding =
document.getElementById("coding").checked;



if(!chess || !book || !coding){


document.getElementById("report").innerHTML =

"❌ Complete all Intelligence quests";


return;


}




intExp +=150;


lastInt=today;



document.getElementById("report").innerHTML =

"🧠 Intelligence Complete<br>"

+

"+150 INT EXP";



checkLevel();

update();



}






// 💪 PHYSICAL

function claimPhysical(){


let today=getDate();



if(lastPhy===today){


document.getElementById("report").innerHTML =

"⚠️ Physical already completed today";


return;


}



let done =

document.getElementById("exercise").checked;



if(!done){


document.getElementById("report").innerHTML =

"❌ Complete Physical Challenge";


return;


}



let reward =
level * 20;



phyExp += reward;


lastPhy=today;



document.getElementById("report").innerHTML =

"💪 Physical Complete<br>"

+

"+"

+

reward

+

" PHY EXP";



checkLevel();

update();



}





// 🌙 DAILY

function claimDaily(){


let today=getDate();



if(lastDaily===today){


document.getElementById("report").innerHTML =

"⚠️ Daily already completed";


return;


}



let run =
document.getElementById("run").checked;


let push =
document.getElementById("push").checked;


let pull =
document.getElementById("pull").checked;


let water =
document.getElementById("water").checked;



if(!run || !push || !pull || !water){


document.getElementById("report").innerHTML =

"❌ Complete all Daily quests";


return;


}




intExp +=100;

phyExp +=100;

dailyExp +=50;


streak++;


lastDaily=today;



document.getElementById("report").innerHTML =

"🌙 Daily Complete<br>"

+

"+250 TOTAL EXP<br>"

+

"🔥 Streak "

+

streak;



checkLevel();

update();



}






// RESET

function resetSystem(){


let confirmReset =

confirm(

"Erase all Shadow System progress?"

);



if(confirmReset){


localStorage.clear();


location.reload();


}


}





// START

update();