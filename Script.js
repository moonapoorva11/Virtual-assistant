let btn =document.querySelector("#btn")
let content= document.querySelector("#content")
let voice =document.querySelector("#voice")

function speak(text){
    let text_speak= new SpeechSynthesisUtterance(text)
    text_speak.rate=1
    text_speak.pitch=1
    text_speak.volume=1
    text_speak.lang="hi-GB"
    window.speechSynthesis.speak(text_speak)
}

function wishMe(){
    let day=new Date()
    let hours =day.getHours()
    if(hours>=0 && hours<12){
        speak("Good Morning Mam")
    }
    else if(hours >=12 && hours <16){
        speak("Good afternoon mam")
    } else{
        speak("Good evening Apoorva")
    }
}
//window.addEventListener('load',()=>{
    //wishMe()
//})



let speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new speechRecognition();
let isRecognizing = false;

// Optional: match recognition language to Hindi
recognition.interimResults = true;

recognition.onstart = () => {
    isRecognizing = true;
};

recognition.onend = () => {
    isRecognizing = false;
};

recognition.onresult = (event) => {
    let currentIndex = event.resultIndex;
    let transcript = event.results[currentIndex][0].transcript;
    console.log("Transcript:", transcript);
    content.innerText = transcript; // Optional: show result in UI
    takeCommand(transcript.toLowerCase());
};

btn.addEventListener("click", () => {
    if (!isRecognizing) {
        recognition.start()
        btn.style.display="none";
        voice.style.display="block";
    } else {
        console.log("Recognition already running");
    }
})

function takeCommand(message){
    btn.style.display="flex"
    voice.style.display="none";
    if(message.includes("hello") ||message.includes("hey")){
        speak("hello apoorva,what can i help you?")
    }
    else if(message.includes("Who are you")){
        speak("i am virtual assistant,creted by apoorva cutipie")
    }
    else if(message.includes("open youtube")){
        speak("opening youtube..")
        window.open("https://www.youtube.com/")
    }
    else if(message.includes("open google")){
        speak("opening google..")
        window.open("https://www.google.com/")
    }
    else if(message.includes("open instagram")){
        speak("opening instgram..")
        window.open("https://www.instagram.com/")
    }
    else if(message.includes("open Calculator")){
        speak("opening Calculator..")
        window.open("Calculator://")
    }
    else{
        speak(`this is what i found on internet regarding ${message}`)
        window.open(`https://www.google.com/search?q=${message}`)
    }

}


