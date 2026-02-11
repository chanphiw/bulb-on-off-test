// toggle on/off bulb images
document.getElementById('bulb-on').addEventListener('click', function() {
    console.log('Bulb is ON');
    document.getElementById('bulb').src = 'images/bulb_on.png';
});

document.getElementById('bulb-off').addEventListener('click', function() {
    console.log('Bulb is OFF');
    document.getElementById('bulb').src = 'images/bulb_off.png';
});



/* -------
การทำงานของโค้ด
ปุ่มเปิดไฟ (bulb-on):

เมื่อคลิกที่ element ที่มี id เป็น bulb-on
จะแสดงข้อความ "Bulb is ON" ใน console
เปลี่ยนภาพของ element ที่มี id เป็น bulb ให้เป็นไฟล์ bulb_on.png

ปุ่มปิดไฟ (bulb-off):

เมื่อคลิกที่ element ที่มี id เป็น bulb-off
จะแสดงข้อความ "Bulb is OFF" ใน console
เปลี่ยนภาพของ element ที่มี id เป็น bulb ให้เป็นไฟล์ bulb_off.png

------------
*/

