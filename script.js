let inp = document.querySelector(".inp")
let ol = document.querySelector(".ol")
let add = document.querySelector(".btn")

// ol.textContent = "red"

add.addEventListener("click",()=>{
    let li = document.createElement("li")
    li.textContent = inp.value
    // ol.textContent = li
    ol.appendChild(li)
    
    inp.value = ""
    li.addEventListener("click",()=>{
        li.remove()
    })
})
