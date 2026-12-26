const form = document.getElementById("formDaftar");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value;
    const jurusan = document.getElementById("jurusan").value;

    document.getElementById("pesan").textContent =
        "Terima kasih " + nama +
        "! Pendaftaran untuk jurusan " +
        jurusan + " berhasil disimulasikan.";

    form.reset();
});