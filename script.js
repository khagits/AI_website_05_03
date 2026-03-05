function openModule(name){

    document.querySelectorAll(".module").forEach(m=>{
        m.style.display="none"
    })

    document.getElementById(name).style.display="block"

}


function openAI(){

    let url=document.getElementById("aiSelect").value
    window.open(url)

}


function addTask(){

    let text=document.getElementById("taskInput").value
    if(!text) return

    let li=document.createElement("li")
    li.textContent=text

    li.onclick=()=>li.style.textDecoration="line-through"

    taskList.appendChild(li)

    document.getElementById("taskInput").value=""

}


function addNote(){

    let text=document.getElementById("noteInput").value
    if(!text) return

    let li=document.createElement("li")
    li.textContent=text

    noteList.appendChild(li)

    document.getElementById("noteInput").value=""

}


function searchNotes(){

    let q=document.getElementById("noteSearch").value.toLowerCase()

    document.querySelectorAll("#noteList li").forEach(li=>{
        li.style.display = li.textContent.toLowerCase().includes(q)
            ? "block":"none"
    })

}


function addDataset(){

    let name=document.getElementById("datasetName").value
    let tag=document.getElementById("datasetTag").value
    let status=document.getElementById("datasetStatus").value

    let li=document.createElement("li")

    li.innerHTML=`
<b>${name}</b> 
[${tag}] 
- ${status}
`

    datasetList.appendChild(li)

}


let time=1500
let timer

function startTimer(){

    timer=setInterval(()=>{

        time--

        let min=Math.floor(time/60)
        let sec=time%60

        timeDisplay.textContent=
            `${min}:${sec.toString().padStart(2,'0')}`

        if(time<=0) clearInterval(timer)

    },1000)

}


function resetTimer(){

    clearInterval(timer)
    time=1500
    timeDisplay.textContent="25:00"

}


function savePrompt(){

    let title=document.getElementById("promptTitle").value
    let text=document.getElementById("promptText").value

    let li=document.createElement("li")

    li.innerHTML=`<b>${title}</b>`

    li.onclick=()=>runPrompt(text)

    promptList.appendChild(li)

}


function runPrompt(text){

    let html=text.replace(/{(.*?)}/g,
        '<input placeholder="$1">')

    promptRunner.innerHTML=html

}


function switchLang(){

    let lang=document.getElementById("language").value

    document.querySelectorAll("[data-en]").forEach(el=>{

        el.textContent=
            lang==="ru" ? el.dataset.ru : el.dataset.en

    })

}


function updateNYTime(){

    let now=new Date()

    let ny=new Date(
        now.toLocaleString("en-US",
            {timeZone:"America/New_York"}))

    nyTime.textContent=
        "New York: "+ny.toLocaleTimeString()

}

setInterval(updateNYTime,1000)
updateNYTime()