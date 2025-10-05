function timing () {
const final = document.getElementById("count");

const date1 = new Date();
const date2 = new Date("2028-07-14T00:00:00");

const date = date2-date1;
const days =Math.floor(date/(1000*60*60*24));
const hour = Math.floor((date/(1000*60*60))%24);
const minutes = Math.floor((date/(1000*60))%60);
const second = Math.floor((date/(1000))%60);
const milisecond = Math.floor((date)%1000);

// final.innerHTML = (`Olympics countDown time: Days:${days} hours:${hour} minutes:${minutes} second:${second} `);
final.innerHTML = 
`
Days: ${days}<br>
Hours: ${hour}<br>
Minutes: ${minutes}<br>
Seconds: ${second}
`;
}
setInterval(timing, 1000)

const final = document.getElementById("root");

// final.style.height = "100vh"
// final.style.display = "flex"
// final.style.justifyContent = "center"
// final.style.alignItems = "center"


const count = document.getElementById("count")
// count.style.fontSize = "100px"

