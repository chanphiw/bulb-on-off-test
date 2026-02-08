// toggle on/off bulb images
document.getElementById('bulb-on').addEventListener('click', function() {
    console.log('Bulb is ON');
    document.getElementById('bulb').src = 'images/bulb_on.png';
});

document.getElementById('bulb-off').addEventListener('click', function() {
    console.log('Bulb is OFF');
    document.getElementById('bulb').src = 'images/bulb_off.png';
});

