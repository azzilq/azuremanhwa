// SEARCH KOMIK
document.getElementById("search")?.addEventListener("input", e => {
  let q = e.target.value.toLowerCase();
  document.querySelectorAll(".card").forEach(c => {
    c.style.display = c.innerText.toLowerCase().includes(q) ? "block" : "none";
  });
});

// KOMENTAR (TANPA LOGIN)
function postComment() {
  let txt = document.getElementById("comment").value;
  if(!txt) return;
  let list = JSON.parse(localStorage.getItem(location.pathname) || "[]");
  list.push(txt);
  localStorage.setItem(location.pathname, JSON.stringify(list));
  document.getElementById("comment").value="";
  showComments();
}

function showComments() {
  let box = document.getElementById("comments");
  if(!box) return;
  let list = JSON.parse(localStorage.getItem(location.pathname) || "[]");
  box.innerHTML="";
  list.forEach(c => box.innerHTML += `<p>💬 ${c}</p>`);
}
document.querySelectorAll(".genre").forEach(cb => {
  cb.addEventListener("change", () => {
    let aktif = [...document.querySelectorAll(".genre:checked")].map(c=>c.value);
    document.querySelectorAll(".card").forEach(card=>{
      let g = card.dataset.genre || "";
      card.style.display = aktif.every(a=>g.includes(a)) || aktif.length==0 ? "block" : "none";
    });
  });
});
                                    
