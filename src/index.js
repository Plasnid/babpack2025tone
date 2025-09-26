import * as Tone from "tone";
console.log("oh those borkies!");
let pageBody = document.querySelector("body");
//* documentation for timing is here:  https://github.com/Tonejs/Tone.js/wiki/Time

//to play a single note
const synth = new Tone.Synth({
    oscillator:{
        type: "sine" // can be sine, square, triangle, or sawtooth
    }
}).toDestination();

//playing a single note
let singleNoteBtn = document.createElement("button");
singleNoteBtn.innerText = "Single Note";
pageBody.appendChild(singleNoteBtn);
singleNoteBtn.addEventListener("click", playSingleNote);

function playSingleNote(e){
    console.log("playing a single note");
    const now = Tone.now();
    // trigger the attack immediately
    synth.triggerAttackRelease("C4", "8n");
};

//playing a 2 bar song, shave and a hair cut
let musicBarBtn = document.createElement("button");
musicBarBtn.innerText = "1 Bar of Music";
pageBody.appendChild(musicBarBtn);
musicBarBtn.addEventListener("click", playMusicBar);
// https://www.ludwig-van.com/main/2022/10/21/the-surprising-origins-of-the-door-knocking-song/
function playMusicBar(e){
    console.log("about to play 1 bar of music, brush and a hair cut");
    //notation is bars:quarters:sixteens
    //c-gg-aflat-g bc
    synth.triggerAttackRelease('C5', '4n', '+0:0:0');
    synth.triggerAttackRelease('G4', '8n', '+0:1:0');
    synth.triggerAttackRelease('G4', '8n', '+0:1:2');
    synth.triggerAttackRelease('Ab4', '4n', '+0:2:0');
    synth.triggerAttackRelease('G4', '4n', '+0:3:0');
    synth.triggerAttackRelease('B4', '4n', '+1:1:0');
    synth.triggerAttackRelease('C5', '4n', '+1:2:0');
}

//play chords with lots of notes!
const pSynth = new Tone.PolySynth({
    oscillator:{
        type: "sine"
    }
}).toDestination();
let chordBtn = document.createElement("button");
chordBtn.innerText = "Play A C Major";
pageBody.appendChild(chordBtn);
chordBtn.addEventListener("click", playAChord);

function playAChord(){
    console.log("function about to play some chords");
    pSynth.triggerAttackRelease(["C3", "E3", "G3"], "4n", '+0:0:0');
}

//what about effects like on a guitar?
// bpm(beats per minute is 120 by default)
const synthWEffects = new Tone.Synth();

/**
 * We also have effects
 * AutoFilter
 * AutoPanner
 * AutoWah
 * BitCrusher
 * Chebyshev
 * Chorus
 * Distortion
 * FeedbackDelay
 * Freeverb
 * FrequencyShifter
 * JCReverb
 * MidSideEffect
 * Phaser
 * PingPongDelay
 * PitchShift
 * Reverb
 * StereoWidener
 * Tremelo
 * Vibrato
 */
//https://tonejs.github.io/docs/15.0.4/classes/FeedbackDelay.html
//can take a number, musical notation, and other values for first value
//second value dry to wet value
//const feedbackDelay = new Tone.FeedbackDelay("8n.", .7);
const feedbackDelay = new Tone.FeedbackDelay({
    delayTime: .7,
    feedback: 0.3,
    wet: 0.5
    //maxDelay: 2
});

synthWEffects.connect(feedbackDelay);
feedbackDelay.toDestination();

function playEffects(){
    //* notes can also be 1n 2n 4n 8n 16n 32n
    synthWEffects.triggerAttackRelease("C4", "8n");
}
let effectsBtn = document.createElement("button");
effectsBtn.innerText = "Play with Effects";
pageBody.appendChild(effectsBtn);
effectsBtn.addEventListener("click", playEffects);



