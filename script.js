const times = ["5am","7am","9am","11am","1pm","3pm","5pm","7pm","9pm","11pm","1am","3am"];

const messages = [
    "wayyy tooo early...",
    "sorry twin its still kinda early im not an early bird twin...",
    "Hello, my name is Lethabo, im studying Computer Science & Economics at UNSW", 
    "Hi gangy im Lethabo im currently a thrid year (holy unc) studying Computer Science & Economics at UNSW i think UNSW is great i really like yallah eats", 
    "i really like listening to music and was super into music production in highschool. My favourite artist of all time is Michael Jackson i think he is the goat. I also like yeat, playboi carti, Brent faiyaz, ken carson, yung fazo, nettspend, slayr, Avenoir and uhh i lowk forgot the rest. im also really open to hearing what other ppl like join this <a href='https://open.spotify.com/playlist/6JNAXXbyVPGByCAH6Z7zJ6?si=5733a47473e24923&pt=35bd717c0ff960ba370dcd12680befc6' target='_blank'>playlist</a> and add whatever you like ", 
    "i love comedy movies and sitcoms my all time favourite is the big bang theory but current favorites are Sillicon Valley and The Office. I like watching standup comedy too my current favorite standup comeidan is Tom Segura", 
    "these are random yt videos that ive enjoyed recently", 
    "i acc love comp sci so much bro i wish i was good at it but tis still goated a goated subj i might end up unemployed but its goated. i hpope to get into SWE but if not also open to data science, consulting and finance roles. i also like oranges i think they are great fruits and i like spaghetti bolognese", 
    "this site was made soley for the purpose of getting into the training program i hope i get in twin do you think ill get in?", 
    "okay this is usually when i go non-verbal and doom scroll - hope you had fun w/ me today", 
    "okay have a good night now (if you want idk its your choice)",
    'zzz.....'
];

const range = document.getElementById("timeRange");
const timeText = document.getElementById("timeText");
const statusText = document.getElementById("statusText");
const stats = document.getElementById("stats");
const audio1 = document.getElementById("bg-audio");
const audio2 = document.getElementById("bg-audio2");
function applyTime(index) {
  const i = Math.max(0, Math.min(times.length - 1, index));
  const currentTime = times[i];
  timeText.textContent = currentTime;
  statusText.innerHTML = messages[i] || "";
  document.body.dataset.time = currentTime;
  stats.style.display = i === 3 ? "block" : "none";
  
  
    if (audio1) { audio1.pause(); audio1.currentTime = 0; }
    if (audio2) { audio2.pause(); audio2.currentTime = 0; }


    if (currentTime === "1pm" && audio1) {
        audio1.volume = 0.55;
        audio1.play().catch(() => {});
    }

    if (currentTime === "1am" && audio2) {
        audio2.volume = 0.2;
        audio2.play().catch(() => {});
    }

  onTimeChanged(currentTime);
}

range.addEventListener("input", () => applyTime(Number(range.value)));
applyTime(Number(range.value));
