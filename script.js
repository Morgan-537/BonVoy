// CONFIGURATION - Replace with your actual keys
const INTASEND_KEY = 'ISPubKey_test_3295c226-7417-4bb8-b82d-f7630a13ae00';
const UNSPLASH_KEY = 'G9EYSZnCz_MDfcwjD_eDqJcyRAgstva62f5ZDKD59xU';

// Fetch the secure key from your server's new /config route
fetch('/config')
  .then(response => response.json())
  .then(data => {
    // Set the token using the key from your .env file
    mapboxgl.accessToken = data.mapboxKey;

    // --- PASTE YOUR MAP INITIALIZATION CODE BELOW ---
    const map = new mapboxgl.Map({
      container: 'map',
      style: 'mapbox://styles/mapbox/streets-v11',
      center: [36.8219, -1.2921], // Nairobi coordinates
      zoom: 12
    });
    // --- END OF MAP INITIALIZATION ---
  })
  .catch(err => console.error('Error loading config:', err));

// 2. Initialize IntaSend
const intasend = new IntaSend({
    public_key: INTASEND_KEY,
    live: false 
});

let groupBalance = 0;

document.getElementById("deposit-btn").addEventListener("click", () => {
    const amount = document.getElementById("deposit-amount").value;
    
    intasend.run({
        amount: amount,
        currency: "KES",
        label: "BonVoy Deposit"
    })
    .on("COMPLETE", (results) => {
        groupBalance += parseFloat(amount);
        document.getElementById("total-balance").innerText = `Ksh ${groupBalance.toLocaleString()}`;
        alert("Success! The Vault has been updated.");
    });
});

// 3. Fetch Images from Unsplash
async function loadImages() {
    const url = `https://api.unsplash.com/photos/random?query=travel,africa&count=4&client_id=${UNSPLASH_KEY}`;
    try {
        const res = await fetch(url);
        const data = await res.json();
        const gallery = document.getElementById('gallery');
        gallery.innerHTML = '';
        data.forEach(photo => {
            const img = document.createElement('img');
            img.src = photo.urls.small;
            gallery.appendChild(img);
        });
    } catch (err) {
        console.error("Unsplash error:", err);
    }
}

loadImages();