const preloader=document.getElementById('preloader')

function hidePreloader(){
    preloader.style.display='none'
}

window.addEventListener('load',hidePreloader)
