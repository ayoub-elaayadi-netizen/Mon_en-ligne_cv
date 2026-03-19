function sendMail() {
  var n = document.getElementById("fn").value.trim();
  var e = document.getElementById("fe").value.trim();
  var s = document.getElementById("fs").value.trim();
  var p = document.getElementById("fp").value.trim();
  var m = document.getElementById("fm").value.trim();
  var st = document.getElementById("fstat");
  if (!n || !e || !m) {
    st.className = "form-status err";
    st.textContent = "Veuillez remplir votre nom, votre email et votre message.";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) {
    st.className = "form-status err";
    st.textContent = "Adresse email invalide.";
    return;
  }
  var body = "Bonjour Ayoub,\n\nJe m'appelle " + n + (p ? " (Tel: " + p + ")" : "") + ".\n\n" + m + "\n\nCordialement,\n" + n + "\n" + e;
  window.location.href = "mailto:elaayadiayoub87@gmail.com?subject=" + encodeURIComponent(s || "Contact via CV") + "&body=" + encodeURIComponent(body);
  setTimeout(function () {
    st.className = "form-status ok";
    st.textContent = "Votre client email a ete ouvert avec le message pre-rempli. Envoyez-le depuis la !";
  }, 1200);
}