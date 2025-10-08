let ta = document.getElementById('mytextarea');
let counter = document.getElementById('char-counter');

document.addEventListener('DOMContentLoaded', () => {
    counter.textContent = "0/" + ta.getAttribute('maxlength');
})

ta.addEventListener('input', () => {
    let count = ta.value.length;
    counter.innerText = count + "/" + ta.getAttribute('maxlength');

    if(count >= 250) {
        ta.classList.toggle('red', true);
        ta.classList.toggle('original', false);
    }

    if (count < 250) {
        ta.classList.toggle('red', false);
        ta.classList.toggle('original', true);
    }
});