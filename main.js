document.getElementById('random-button').addEventListener('click', function() {
    const randomColor1 = Math.floor(Math.random()*16777215).toString(16);
    const randomColor2 = Math.floor(Math.random()*16777215).toString(16);
    document.body.style.background = `linear-gradient(to right, #${randomColor1}, #${randomColor2})`;
});

document.getElementById('text-input').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        const text = event.target.value;
        if (text.trim() !== '') {
            const li = document.createElement('li');
            li.textContent = text;
            document.getElementById('text-list').appendChild(li);
            event.target.value = '';
        }
    }
});

let clickCount = 0;
document.getElementById('click-button').addEventListener('click', function() {
    clickCount++;
    document.getElementById('click-count').textContent = clickCount;
});

document.getElementById('user-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    if (name === '' || email === '') {
        alert('Please fill in all fields.');
    }
    else {
        document.body.style.background = 'green';
    }
});
// hover change image
const image = document.getElementById('image');
image.addEventListener('mouseover', function() {
    image.src = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxtV7KahD8a8YyASgPi6jjRmS8tG4diCWfCw&s';
});
image.addEventListener('mouseout', function() {
    image.src = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYIYijxbhbIV8sei-U0cHtfTKfXNm5yJqyTA&s';
});