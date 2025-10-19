
let roomlight =document.querySelector('#roomlight')

let onbtn = document.querySelector('.onbtn')


function turnOnLight(){
    roomlight.src="asstes/img/lighton.png";
}

onbtn.addEventListener('click',turnOnLight)



let offbtn = document.querySelector('.offbtn')

function turnOffLight(){
    roomlight.src="asstes/img/lightoff.png";
}

offbtn.addEventListener('click',turnOffLight)


