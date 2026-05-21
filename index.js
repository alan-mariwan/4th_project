const inputBox=document.querySelector("#input-box");
const list=document.querySelector("#list")
const button=document.querySelector('button');

button.addEventListener('click',function clicked(){
    if(inputBox.value===''){
        alert("you must write something")
    }else{
        const li=document.createElement("li");
        li.innerHTML=inputBox.value;
        list.appendChild(li);
        let span=document.createElement('span')
        span.innerHTML='\u00d7';
        li.appendChild(span);
    }

    inputBox.value=''
    save()
})

list.addEventListener('click',function(e){
    if(e.target.tagName==='LI'){
        e.target.classList.toggle('checked')
        save()
    }else if(e.target.tagName==='SPAN'){
        e.target.parentElement.remove()
        save()
    }
},false)

show()
function save(){
    localStorage.setItem('data',list.innerHTML)
}
function show(){
    list.innerHTML=localStorage.getItem('data')
}