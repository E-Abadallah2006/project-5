// //////////////////////////////////////////////////////////////

let backgroundoption = true ;
let intervalbackground ;
// //////////////////////////////////////////////////////////////////////


// ////////////////////////////////////////////////////////////////////////////////
let gearicon =document.querySelector(".box-icon .fas.fa-cog")

let settingbox = document.querySelector(".setting-box")

gearicon.onclick = function(){

gearicon.classList.toggle("fa-spin");

settingbox.classList.toggle("open")

}

// ///////////////////////////////////////////////////////////////////////////////

const colorlist = document.querySelectorAll(".color-list li")


colorlist.forEach( 

   function(li){
      li.addEventListener( "click",  

         function(e){
document.documentElement.style.setProperty( "--main-color", e.target.dataset.color )

         }
       )
   } 

  )
/////////////////////////////////////////////////////////////////// // ////////////////////////////



let randomback =document.querySelectorAll(".randomback span") 

randomback.forEach(
   function(span){

span.addEventListener( "click" , 
   function(e){

e.target.parentElement.querySelectorAll(".active").forEach(
   
   function(element){

      element.classList.remove("active")

   }

)

e.target.classList.add("active");

if(e.target.dataset.background==="yes"){
   backgroundoption = true ;
   
   controlback();
}else{
backgroundoption = false;
 
clearInterval(intervalbackground);

}


      
   }
 )

   }
)

// ///////////////////////////////////////////////////////////////////////////////////


let landingpadge= document.querySelector(".landing-padge")
let arrayimg =["p2.jpg","p1.jpg","p3.jpg","p4.jpg","p5.jpg"
   ];


   let randomnum= Math.floor( Math.random()* arrayimg.length )
landingpadge.style.backgroundImage = 'url( " img/' +arrayimg[randomnum]+ '  "  )'



function controlback(){   

if( backgroundoption === true){ 

 intervalbackground =  setInterval(function() {


 let randomnum= Math.floor( Math.random()* arrayimg.length )



landingpadge.style.backgroundImage='url("img/'+arrayimg[randomnum]+'")';


   } ,5000); 

  }

    }

    controlback();

   /////////////////////////////////////////////////////////////////////////////////////////



   // /////////////////////////////////////////////////////////////

////ازاى تعمل حركة السكرول اللى هوا اول ماتيجى على الجزء ده مثلا يحصل فانكشن معينه

let allskills = document.querySelector(".skills")


window.onscroll= function(){

// // ارتفاع الجزء اللى فوق السكشن اللى احنا مستهدفينه
let skillsoffsetTop = allskills.offsetTop ;


// //ارتفاع الجزء اللى احنا مستهدفينه
let skillsOuterHeight = allskills.offsetHeight ;

////ارتفاع الويندو ذات نفسها
let windowHeight = this.innerHeight ; 

////الجزء اللى انا عملتله اسكرول
let windowScrollTop = this.pageYOffset;

// //المعادله دى معناها ان انت وصلت للجزء اللى انت عايزه
if(windowScrollTop >  (skillsoffsetTop + skillsOuterHeight - windowHeight ) ){

let allspanprogress = this.document.querySelectorAll(".skills-box .skill-progress span ")


allspanprogress.forEach(
   function(sk){

      sk.style.width = sk.dataset.progress;

   }
)

}


}

// //////////////////////////////////////////////////////////////////////////////////////////

// popup box //

let gallaryImg = document.querySelectorAll(".gallary img")


gallaryImg.forEach(
   function(img){
      img.addEventListener( "click" ,
         function(e){

           let overlay = document.createElement("div")

           overlay.className = "popup-overlay"

           document.body.appendChild(overlay)

           let popupbox = document.createElement("div")

            popupbox.className = "popup-box"



if(img.alt !== null){

            let imghead = document.createElement("h3")

            let imgtext = document.createTextNode(img.alt)

             imghead.appendChild(imgtext)

             popupbox.appendChild(imghead)

           }        


            let popupboxImg = document.createElement("img")

            popupboxImg.src = img.src

            popupbox.appendChild(popupboxImg)

            document.body.appendChild( popupbox)



            let closeButton = document.createElement("span")

            let closeButtonText = document.createTextNode("x")

            closeButton.appendChild(closeButtonText);

            closeButton.className = "close-button"

            popupbox.appendChild(closeButton)
              
// //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// //دى او دى الاتنين ينفعوا علشان اول ما تضغط على الاسبان البوباب تتقفل هيا و الاوفر لاى   لان لو انت حددت  الx ذات نفسها مش هتشتغل لان العنصر اصلا مش موجود فى الصفحه ده عنصر بيتكريت دينامك عشان استهدفنا عنصر الاسبان 


            closeButton.addEventListener( "click", 
               function(){
                  popupbox.remove();
                  overlay.remove();

               }
            )



            // document.addEventListener(  "click",
            //    function(e){
            //       if(e.target.className=="close-button"){
                    
            //          e.target.parentNode.remove();
            //          document.querySelector(".popup-overlay").remove();

            //       }
            //    }
            //  )

// //////////////////////////////////////////////////////////////////////



           
          

         }
       )
   }
)

// //////////////////////////////////////////////////////////////////////////////////////////////////// //
// Bullets//
let allbullets = document.querySelectorAll(".nav-bullets .bullet")
let alllinks = document.querySelectorAll(".header-landing ul a")

function controlscroll(elements){  

elements.forEach( 
   function(element){
      element.addEventListener("click" , 
         function(e){
           document.querySelector(e.target.dataset.section).scrollIntoView({
            behavior: "smooth"
           })
         }
       )
   }
  )

 }
controlscroll(allbullets);
controlscroll(alllinks);


//   /////////////////////////////////////////////////////////////////////////////////////////
