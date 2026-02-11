fetch("nav.html")
    .then(res => res.text())
    .then(data => document.querySelectorAll(".navbar").forEach (nav =>{
        nav.innerHTML = data;
    }));


fetch("footer.html")
   .then(res => res.text())
   .then(data => document.querySelectorAll(".footerBar").forEach(
    foot =>{
        foot.innerHTML = data;
    }
   ))

