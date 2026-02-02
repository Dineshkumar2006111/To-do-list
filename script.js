 function addd(){
                
                var inp=document.getElementById("inp")
                var exlist=document.getElementById("ul")
                var newlist=document.createElement("li")
                newlist.setAttribute("class","jj")
                newlist.innerHTML=inp.value+"<button style=\"border-color: black; margin: 10px;\" onclick=\"delet(event)\">Finish</button>"
                exlist.append(newlist)
                inp.value=""
            }
            function delet(event){
                event.target.parentElement.remove()
            }