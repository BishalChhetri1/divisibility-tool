const user_input = document.getElementById('input_number');
const spans = document.querySelectorAll('.outcome span');

user_input.addEventListener('input', (event) => {
   const dividend = parseInt(event.target.value);

    if (isNaN(dividend)) {
        for (let i = 0; i < spans.length; i++) {
            spans[i].classList.remove('true'); }
            
        return; }

    for (let i = 0; i < spans.length; i++) {
        const divisor = parseInt(spans[i].getAttribute('data-divisor'));

      if (dividend % divisor === 0) {
            spans[i].classList.add('true');  } 
        
       else {
            spans[i].classList.remove('true'); }
    }
});

