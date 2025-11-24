var grow =0
var btn = document.querySelector('button')
var h2 = document.querySelector('h2')
var inner = document.querySelector('.inner')

btn.addEventListener('click',function(){

 btn.style.pointerEvents ='none'
  var num = 50 + Math.floor(Math.random()*100)
   var int = setInterval(()=>{
    grow++;
    h2.innerHTML = grow+'%'
    inner.style.width= grow+'%'
   },num);

   setTimeout(()=>{
    clearInterval(int)
    btn.style.opacity=0.5
    btn.innerHTML = 'Downloaded'
    console.log('you file will be Downloaded in',num/10,'seconds');
   },num*100);
})