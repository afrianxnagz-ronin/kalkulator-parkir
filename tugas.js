// Fungsi menghitung biaya motor
function calculateMotorcycle(hours) {
    if (hours <= 0) return 0; // jika waktu tidak valid
    let biaya = 2000; // biaya pertama masuk
    if (hours > 1) {
        biaya += (hours - 1) * 1000; // jam berikutnya
    }
    return biaya;
}

// Fungsi menghitung biaya mobil
function calculateCar(hours) {
    if (hours <= 0) return 0; // jika waktu tidak valid
    let biaya = 5000; // biaya pertama masuk
    if (hours > 1) {
        biaya += (hours - 1) * 2000; // jam berikutnya
    }
    return biaya;
}

// Fungsi menghitung total pendapatan
function calculateTotal() {
    const motorHoursInput = document.getElementById("motorHours").value;
    const carHoursInput = document.getElementById("carHours").value;

    // Konversi string input jadi array angka
    const motorHours = motorHoursInput.split(",").map(Number);
    const carHours = carHoursInput.split(",").map(Number);

    let total = 0;

    // Hitung total biaya motor
    motorHours.forEach(jam => {
        total += calculateMotorcycle(jam);
    });

    // Hitung total biaya mobil
    carHours.forEach(jam => {
        total += calculateCar(jam);
    });

    // Tampilkan hasil
    document.getElementById("result").textContent = "Rp " + total.toLocaleString();
}
