// const inputs = document.querySelectorAll('.inps');
// const body = document.body;

// // const inp1 = document.querySelector()

// // inputs
// console.log(inputs);


// const inputsArraay = Array.from(inputs);
// console.log(inputsArraay);


// const forkinp = inputsArraay.map(inp => {
    
//     inp.addEventListener('change', event => {
//         // body.style.backgroundColor = 'red';
//         console.log(inp.getAttribute('value'));
        
//         body.style.backgroundColor = inp.getAttribute('value');
//         console.log('text');
        
//     })
// })


// 2 task

// const nameInput = document.querySelector('#name-input');
// const spanHello = document.querySelector('#name-output');

// // nameInput.addEventListener('focus', event => {
// //     event.preventDefault();


// // })

// nameInput.addEventListener('blur', event => {
//     event.preventDefault();
//     spanHello.innerHTML = nameInput.value;
//     console.log(nameInput.value);

//     if (nameInput.value === '') {
//         spanHello.innerHTML = 'незнайомець';
//     }
    
// })

// task3

// const validSixNum = document.querySelector('#validation-input');
// console.log(validSixNum);


// validSixNum.addEventListener('blur', event => {
//     // event.preventDefault();

//     if (validSixNum.value.length < 6) {
//         if (validSixNum.classList.contains('invalid')) {

//         } else {
//             validSixNum.classList.add('invalid')
//         }
//     } else {
//         if (validSixNum.classList.contains('valid')) {

//         } else {
//             validSixNum.classList.add('valid')
//         }
//     }
// })

// const range = document.querySelector('#font-size-control');
// console.log(range);

// const textsopan = document.querySelector('#text');

// range.addEventListener('mouseup', event => {
//     event.preventDefault();
//     console.log(range.value);
    
//     textsopan.style.fontSize = `${range.value}px`;
// })