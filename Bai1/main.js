document.getElementById('btnClick').addEventListener('click', function() {
    const msg = document.getElementById('message');
    msg.innerText = "Deploy lên Git thành công! Hệ thống chạy tốt. 🎉";
    msg.style.color = "#28a745";
    msg.style.fontWeight = "bold";
    msg.style.marginTop = "20px";
});