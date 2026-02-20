

let hagiHeight = 0
let totalHalo = 2
let t0
let t1
let time

// let interval = setInterval(function() {
//     if (hagiHeight > 10) {

//     } else {
//         hagiHeight++
//     }
// }, 3000)


function playAudio() {
    let audio = new Audio()
    audio.src = "audio/partyblower.mp3"
    audio.play()
}


function summonHalo() {

    totalHalo++

    if (t0 == null) {
        t0 = Date.now()
    } else {
    }

    t1 = Date.now()

    document.getElementById("halobtn").remove()
    // const btn = sdocument.createElement('button')
    // btn.id = "halobtn"
    const halo = document.createElement('img')
    halo.src = "images/halo.webp"
    halo.id = "halobtn"
    // btn.style.top = Math.random() * 100 + "%"
    // btn.style.left = Math.random() * 100 + "%"
    // btn.addEventListener("click", summonHalo)
    // btn.appendChild(halo)
    halo.addEventListener("click", summonHalo)
    halo.style.top = Math.random() * 100 + "%"
    halo.style.left = Math.random() * 100 + "%"
    document.getElementById("input").appendChild(halo)

    const hagiHalo = document.createElement('img')
    hagiHalo.src = "images/halo.webp"
    hagiHalo.className = "halo"
    document.getElementById("output").insertBefore(hagiHalo, document.getElementById("output").children[1])

    playAudio()

    time = t1 - t0

    document.getElementById("th").innerHTML = "Halos: " + totalHalo

    // console.log(totalHalo, time)
    // document.getElementById("hps").innerHTML = "Halo/s: " + (totalHalo/Math.floor(time / 1000))

    t0 = Date.now()

}

function reset() {
    const elements = document.querySelectorAll('.' + "halo");
    
    elements.forEach(element => {
        if (element.id == "hagiHalo") {

        } else {
            element.remove();
        }
    });
    totalHalo = 2
    document.getElementById("th").innerHTML = "Halos: " + totalHalo
}