console.log("currency convertor");
  const BASE_URL =
 "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2024-03-06/v1/currencies";
 let imgto=document.querySelector(".ito");
 let imgfrom=document.querySelector(".ifrom");
 let dropdowns = document.querySelectorAll(".dropdown select")
 let input=document.querySelector(".input");
 let fselect=document.querySelector(".fselect");
 let tselect=document.querySelector(".tselect");
 let btn=document.querySelector(".btn");
 let msg=document.querySelector(".msg");
 //Logic for selection of diffrent currency
  for(select of dropdowns){
    for(code in countryList){
   let newOption=document.createElement("option");
   newOption.innerText = code;
   newOption.value = code;
   if(select.name==="from"&code==="USD"){
    newOption.selected="selected";
   }
   if(select.name==="to"&&code==="INR"){
    newOption.selected="selected";
   }
   select.append(newOption)
   
  }
    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
    })

}

//Logic for Updating Flag
 const updateFlag=(element)=>{
//console.log(element);
currCode=element.value;
countryCode=countryList[currCode];
let newSrc=`https://flagsapi.com/${countryCode}/shiny/32.png`;
if(element.name==="from"){
    imgfrom.src=newSrc;
}if(element.name==="to"){
    imgto.src=newSrc;
}
  }

//Logic for the Conversion
btn.addEventListener("click",async(evt)=>{
  evt.preventDefault();
  let amtVal=input.value;
  if(amtVal=='' || amtVal<1){
    amtVal=1;
    input.value="1";
  }
  let URL =`${BASE_URL}/${fselect.value.toLowerCase()}.json`
  let response=await fetch(URL);
  let data=await response.json();
 // console.log(data);
 // console.log(data.usd);
  //let value=`data.${fselect.value.toLowerCase()}.${tselect.value.toLowerCase()}`;
  let Fval=fselect.value.toLowerCase();
  let Tval=tselect.value.toLowerCase();
  console.log(data);
  //console.log(data[Fval]);
  let r=data[Fval];
  let rate=r[Tval];
  let cVal=input.value*rate;
  console.log("Conversion is " , cVal);
 // console.log(r);
 // console.log(r[Tval]);
 // console.log(Fval);
 // console.log(Tval);
 msg.innerText=`${input.value} ${fselect.value} = ${cVal} ${tselect.value}`
 })
