// script.js

const apiKey = "YOUR_API_KEY"; // replace with your actual API key

// Entry point: triggered from the button
function findCafes() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        console.log("User location:", lat, lng);
        useLocation(lat, lng);
      },
      () => alert("Location access denied or unavailable.")
    );
  } else {
    alert("Geolocation is not supported by this browser.");
  }
}

// Use Google Maps Places API (new version)
async function useLocation(lat, lng) {
  try {
    // Import the new Places library
    const { Place, SearchNearbyRankPreference } = await google.maps.importLibrary("places");

    const request = {
      fields: ["displayName", "location", "photos", "rating", "id"],
      locationRestriction: {
        center: new google.maps.LatLng(lat, lng),
        radius: 1500
      },
      includedPrimaryTypes: ["cafe"],
      rankPreference: SearchNearbyRankPreference.POPULARITY
    };

    // ✅ Correct method (not findNearby!)
    const { places } = await Place.searchNearby(request);

    if (places && places.length > 0) {
      console.log("Nearby cafes:", places);
      displayCards(places);
    } else {
      alert("No cafes found.");
    }
  } catch (err) {
    console.error("Error fetching Places API:", err);
    alert("Error fetching cafes.");
  }
}

// Render cafe cards
function displayCards(cafes) {
  const container = document.querySelector(".cards");
  container.innerHTML = "";

  cafes.forEach((cafe, i) => {
    const wrapper = document.createElement("div");
    wrapper.className = "swipe-wrapper";
    wrapper.style.zIndex = 200 - i;

    const card = document.createElement("div");
    card.className = "location-card";

    const imgUrl =
      cafe.photos && cafe.photos.length > 0
        ? cafe.photos[0].getURI({ maxWidth: 400 })
        : "https://via.placeholder.com/250x150?text=No+Image";

    const cafeData = {
      name: cafe.displayName?.text || "Unnamed Cafe",
      id: cafe.id,
      photo: imgUrl,
      rating: cafe.rating || "N/A",
    };

    card.innerHTML = `
      <img src="${imgUrl}" alt="${cafeData.name}" />
      <h3>${cafeData.name}</h3>
      <p>⭐️ Rating: ${cafeData.rating}</p>
      <p><small>Swipe right to save 💖</small></p>
    `;

    wrapper.appendChild(card);
    container.appendChild(wrapper);

    // Swipe handling with Hammer.js
    const hammertime = new Hammer(wrapper);
    hammertime.on("swipeleft", () => {
      wrapper.style.transform = "translateX(-150%) rotate(-15deg)";
      wrapper.style.opacity = 0;
      setTimeout(() => wrapper.remove(), 100);
    });
    hammertime.on("swiperight", () => {
      saveCafe(JSON.stringify(cafeData));
      wrapper.style.transform = "translateX(150%) rotate(15deg)";
      wrapper.style.opacity = 0;
      setTimeout(() => wrapper.remove(), 100);
    });
  });
}

// Save cafe to localStorage
function saveCafe(cafeJSON) {
  const cafe = JSON.parse(cafeJSON);
  let saved = JSON.parse(localStorage.getItem("savedCafes") || "[]");

  if (!saved.find((c) => c.id === cafe.id)) {
    saved.push(cafe);
    localStorage.setItem("savedCafes", JSON.stringify(saved));
    alert(`${cafe.name} saved!`);
  } else {
    alert(`${cafe.name} is already saved.`);
  }
}

// Show saved cafes
function showSaved() {
  const container = document.querySelector(".cards");
  container.innerHTML = "";

  const saved = JSON.parse(localStorage.getItem("savedCafes") || "[]");

  if (saved.length === 0) {
    container.innerHTML = "<p>No saved cafes yet 😢</p>";
    return;
  }

  saved.forEach((cafe) => {
    const card = document.createElement("div");
    card.className = "location-card";
    card.innerHTML = `
      <img src="${cafe.photo}" alt="${cafe.name}" />
      <h3>${cafe.name}</h3>
      <p>⭐️ Rating: ${cafe.rating}</p>
    `;
    container.appendChild(card);
  });
}
