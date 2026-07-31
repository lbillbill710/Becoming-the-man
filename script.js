const scriptures = [

{
verse:"Be strong and courageous. Do not be afraid. - Joshua 1:9",
challenge:"Walk in courage today."
},

{
verse:"Iron sharpens iron, and one man sharpens another. - Proverbs 27:17",
challenge:"Encourage another brother today."
},

{
verse:"I can do all things through Christ who strengthens me. - Philippians 4:13",
challenge:"Attack today's mission with faith."
}

];



document.getElementById("startButton").onclick=function(){


let name=document.getElementById("name").value;


if(name===""){

alert("Enter your name.");

return;

}


document.getElementById("setup").style.display="none";


document.getElementById("app").classList.remove("hidden");


document.getElementById("welcome").innerHTML=
"Welcome "+name+". Become who you were called to be.";



let verse =
scriptures[Math.floor(Math.random()*scriptures.length)];


document.getElementById("verse").innerHTML=
verse.verse;


document.getElementById("challenge").innerHTML=
"🔥 Challenge: "+verse.challenge;


};





document.getElementById("completeButton").onclick=function(){


let score=0;


document.querySelectorAll(".goal").forEach(function(item){


if(item.checked){

score+=Number(item.value);

}


});


document.getElementById("result").innerHTML=
"Daily Score: "+score+"%";


};





document.getElementById("saveReflection").onclick=function(){


localStorage.setItem(

"reflection",

document.getElementById("reflection").value

);



document.getElementById("saved").innerHTML=
"Reflection saved.";

};
