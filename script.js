function highlight(box){

let boxes=document.querySelectorAll(".project-box")

boxes.forEach(b=>{
b.classList.remove("active")
})

box.classList.add("active")

}