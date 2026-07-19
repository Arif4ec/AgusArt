function bukaUndangan(){

    document.getElementById("cover").style.display = "none";
    document.getElementById("content").style.display = "block";

    document.getElementById("musik").play();

}

const tanggalNikah = new Date("September 20, 2026 09:00:00").getTime();

setInterval(function(){

    const sekarang = new Date().getTime();

    const selisih = tanggalNikah - sekarang;

    const hari = Math.floor(selisih / (1000 * 60 * 60 * 24));

    const jam = Math.floor((selisih % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    const menit = Math.floor((selisih % (1000 * 60 * 60)) / (1000 * 60));

    const detik = Math.floor((selisih % (1000 * 60)) / 1000);

    document.getElementById("hari").innerHTML = hari;
    document.getElementById("jam").innerHTML = jam;
    document.getElementById("menit").innerHTML = menit;
    document.getElementById("detik").innerHTML = detik;

},1000);