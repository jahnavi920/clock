var c=document.querySelector('#ctime')
setInterval(()=>{
    let h,m,s,status
    let dateObject=new Date()
    h=dateObject.getHours()
    status = h<=12 ? "AM" :"PM"
    h=h%12
    m=dateObject.getMinutes()
    s=dateObject.getSeconds()
    h=h<10 ? `0${h}`:h
    m=m<10 ? `0${m}`:m 
    s=s<10 ? `0${s}`:s
    ctime.innerHTML=`${h}:${m}:${s} ${status}`
},1000)


/*
var ctime=document.querySelector('#ctime')
setInterval(()=>{let h,m,s,status
let dateObject=new Date()
h=dateObject.getHours()
m=dateObject.getMinutes()
s=dateObject.getSeconds()
status=h<=12 ? "AM" :"PM"
ctime.innerHTML=`${h}:${m}:${s} ${status}`
},1000)
*/