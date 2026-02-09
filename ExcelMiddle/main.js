function toggleTheme() {
    const body = document.body;
    const icon = document.getElementById('t-icon');
    const text = document.getElementById('t-text');

    body.classList.toggle('day-mode');

    if (body.classList.contains('day-mode')) {
        icon.innerText = '☀️';
        text.innerText = 'وضع النهار';
    } else {
        icon.innerText = '🌙';
        text.innerText = 'تحويل الوقت';
    }
}

// تحريك النجوم مع السكرول لعمق سينمائي
window.addEventListener('scroll', () => {
    let value = window.scrollY;
    document.getElementById('stars').style.transform = `translateY(${value * 0.5}px)`;
});