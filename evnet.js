const Quotes = [
    "Success is not final, failure is not fatal; it is the courage to continue that counts.",
    "Don’t watch the clock; do what it does. Keep going.",
    "Opportunities don't happen. You create them.",
    "The harder you work for something, the greater you’ll feel when you achieve it.",
    "Don’t wait for opportunity. Create it.",
    "It always seems impossible until it’s done.",
    "Strength doesn’t come from what you can do; it comes from overcoming the things you thought you couldn’t.",
    "Your struggles develop your strengths.",
    "Turn your wounds into wisdom.",
    "Fall seven times and stand up eight.",
    "Work hard in silence, let your success make the noise.",
    "Hard work beats talent when talent doesn’t work hard.",
    "The only place where success comes before work is in the dictionary.",
    "Do something today that your future self will thank you for.",
    "There are no secrets to success. It is the result of preparation, hard work, and learning from failure.",
    "Perseverance is not a long race; it is many short races one after the other.",
    "You don’t have to be great to start, but you have to start to be great.",
    "Keep going. Everything you need will come to you at the perfect time.",
    "Our greatest glory is not in never falling, but in rising every time we fall.",
    "Don’t quit. Suffer now and live the rest of your life as a champion.",
    "Believe you can, and you’re halfway there.",
    "You are capable of amazing things.",
    "The only person you are destined to become is the person you decide to be.",
    "Trust yourself. You know more than you think you do.",
    "If you believe it will work out, you’ll see opportunities. If you believe it won’t, you’ll see obstacles.",
    "Keep your face always toward the sunshine—and shadows will fall behind you.",
    "Positive anything is better than negative nothing.",
    "With the new day comes new strength and new thoughts.",
    "Happiness is not something ready-made. It comes from your own actions.",
    "The best way to predict the future is to create it."
];


// ye ho gya automaticlly 5sec mai chnage hota rahega without click button
// function ak(){

// const text=document.getElementById("qoutes")
// const index=Math.floor(Math.random()*Quotes.length);
// text.textContent=Quotes[index];
// }

// setInterval(ak,3000)



// through vents opertion 
// const button=document.querySelector('button')
// // ('click'),('dblclick')('mousemove')
// button.addEventListener('mousemove',()=>{
//     const text=document.getElementById("qoutes")
//     const index=Math.floor(Math.random()*Quotes.length);
//     text.textContent=Quotes[index];  
// })



// keyword Events
// this  means user change the value through keyword if user click the keyword button then events is startdocument.querySelector('button')
//(keydown),(keyup)
// document.addEventListener('keyup',()=>{
//     const text=document.getElementById("qoutes")
//     const index=Math.floor(Math.random()*Quotes.length);
//     text.textContent=Quotes[index];  
// }) 


// Event Object
// document.addEventListener('keyup',(event)=>{
//     // console.log(event)
//     // event.key
//     if(event.key=="Enter")
//     {
//     const text=document.getElementById("qoutes")
//     const index=Math.floor(Math.random()*Quotes.length);
//     text.textContent=Quotes[index];
// }
//  })

const button=document.querySelector('button')
// ('click'),('dblclick')('mousemove')
button.addEventListener('click',(event)=>{
    console.log(event.target)
    console.log(event.type)
    console.log(event.clientX)
    console.log(event.clientY)
    const text=document.getElementById("qoutes")
    const index=Math.floor(Math.random()*Quotes.length);
    text.textContent=Quotes[index];  
})






