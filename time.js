let barDisp = document.querySelector("#bar")
let beatDisp = document.querySelector("#beat")
let sixteenthDisp = document.querySelector("#sixteenth")
let countDisp = document.querySelector("#count")

let counter = 0;
let bar = 1;
let beat = 1;
let sixteenth = 1


let bpm = 92;

const bpm2ms = function(){
    return 60000/bpm
}

const kick = new Tone.MembraneSynth().toDestination();
var snare = new Tone.NoiseSynth(
    {

        noise  : {
            type  : "brown"
        }  ,
        envelope  : {
            attack  : 0.005 ,
            decay  : 0.1 ,
            sustain  : 0.02
        }
    }
).toDestination();

const kickHits = [1,5,9,13, 16]
const snareHits = [5, 13]

const updateTransport  = function(){

    sixteenth = counter%16 +1
    beat = Math.floor((counter%16)/4) + 1
    bar = Math.floor(counter / 16) + 1;

    barDisp.innerText = bar.toString()
    beatDisp.innerText = beat.toString()
    sixteenthDisp.innerText = sixteenth.toString()
    countDisp.innerText = counter.toString()

    if (kickHits.includes(sixteenth)){
        kick.triggerAttackRelease("C2", "8n")
    }
    if (snareHits.includes(sixteenth)){
        snare.triggerAttackRelease( "8n")
    }
    if (bar ==3){
        if (sixteenth%2){
            snare.triggerAttackRelease( "8n")
        }

    }
    counter++

}

let buttons = document.querySelectorAll("button")

let transport;
buttons[0].addEventListener("click",()=>{
    if(!transport){
        transport = setInterval(updateTransport, bpm2ms()/4)
    }

})

buttons[1].addEventListener("click",()=>{
    clearInterval(transport)
    transport = null;
})

buttons[2].addEventListener("click",()=>{
    counter = 0;
})
