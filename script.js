let userMap;
let userMarker;
let userCircle;
let watchId;
let currentLocation = null;
let activeBookingLot = null;
let activeResults = [];

const mapStatus = document.getElementById('mapStatus');
const mapInfo = document.getElementById('mapInfo');
const locateBtn = document.getElementById('locateBtn');
const searchForm = document.getElementById('searchForm');
const parkingResults = document.getElementById('parkingResults');
const resultsToolbar = document.getElementById('resultsToolbar');
const resultsCount = document.getElementById('resultsCount');
const availableOnly = document.getElementById('availableOnly');
const searchMapCard = document.getElementById('searchMapCard');
const searchMapStatus = document.getElementById('searchMapStatus');
const sortNearestBtn = document.getElementById('sortNearestBtn');

const parkingLots = [
  { id: 1, name: 'CG Road Parking', city: 'Ahmedabad', area: 'C.G. Road', state: 'Gujarat', coords: [23.0283, 72.5754], available: 3, total: 25, price: '₹60/hr', address: 'Near Gulmohar Park', phone: '+91 79 5566 7788' },
  { id: 2, name: 'Law Garden Parking', city: 'Ahmedabad', area: 'Law Garden', state: 'Gujarat', coords: [23.0284, 72.5847], available: 7, total: 30, price: '₹55/hr', address: 'Near Law Garden', phone: '+91 79 2233 4455' },
  { id: 3, name: 'Himalaya Mall Parking', city: 'Ahmedabad', area: 'Gurukul', state: 'Gujarat', coords: [23.0396, 72.566], available: 9, total: 40, price: '₹52/hr', address: 'Alpha One Mall, Motera', phone: '+91 79 8765 4321' },
  { id: 4, name: 'Sabarmati Riverfront Parking', city: 'Ahmedabad', area: 'Riverfront', state: 'Gujarat', coords: [23.0494, 72.6013], available: 5, total: 28, price: '₹50/hr', address: 'Near Sabarmati Riverfront', phone: '+91 79 9987 6655' },
  { id: 5, name: 'Kankaria Lake Parking', city: 'Ahmedabad', area: 'Kankaria', state: 'Gujarat', coords: [23.0204, 72.5854], available: 4, total: 24, price: '₹58/hr', address: 'Near Kankaria Lake', phone: '+91 79 3344 5566' },
  { id: 6, name: 'Manek Chowk Parking', city: 'Ahmedabad', area: 'Old City', state: 'Gujarat', coords: [23.0291, 72.5762], available: 2, total: 18, price: '₹48/hr', address: 'Near Manek Chowk', phone: '+91 79 4455 6677' },
  { id: 7, name: 'ISKCON Cross Road Parking', city: 'Ahmedabad', area: 'ISKCON Road', state: 'Gujarat', coords: [23.0392, 72.5236], available: 12, total: 50, price: '₹55/hr', address: 'Near ISKCON Temple', phone: '+91 79 1234 5678' },
  { id: 8, name: 'SG Highway Parking', city: 'Ahmedabad', area: 'S.G. Highway', state: 'Gujarat', coords: [23.0563, 72.5165], available: 5, total: 30, price: '₹45/hr', address: 'Near Palladium Mall', phone: '+91 79 9898 1234' },
  { id: 9, name: 'Railway Station Parking', city: 'Ahmedabad', area: 'Kalupur Station', state: 'Gujarat', coords: [23.0323, 72.5926], available: 6, total: 32, price: '₹50/hr', address: 'Near Kalupur Railway Station', phone: '+91 79 6677 8899' },
  { id: 10, name: 'Airport Parking', city: 'Ahmedabad', area: 'Airport Road', state: 'Gujarat', coords: [23.0735, 72.6350], available: 8, total: 42, price: '₹65/hr', address: 'Sardar Patel Airport', phone: '+91 79 5544 3322' },
  { id: 11, name: 'Satellite Market Parking', city: 'Ahmedabad', area: 'Satellite', state: 'Gujarat', coords: [23.0514, 72.5289], available: 4, total: 22, price: '₹48/hr', address: 'Satellite Market Complex', phone: '+91 79 6677 8899' },
  { id: 12, name: 'Navrangpura Parking', city: 'Ahmedabad', area: 'Navrangpura', state: 'Gujarat', coords: [23.0270, 72.5530], available: 6, total: 20, price: '₹40/hr', address: 'Navrangpura Police Station', phone: '+91 79 1122 3344' },
  { id: 13, name: "Alpha One Mall Parking", city: "Ahmedabad", area: "Vastrapur", state: "Gujarat", coords: [23.0397, 72.5312], available: 55, total: 300, price: "₹30/hr", address: "Ahmedabad One Mall, Vastrapur", phone: "+91 79 4000 1005"},
  { id: 14, name: "Science City Parking", city: "Ahmedabad", area: "Science City", state: "Gujarat", coords: [23.0746, 72.502], available: 75, total: 250, price: "₹30/hr", address: "Science City Main Gate", phone: "+91 79 4000 1010"},
  { id: 15, name: "GMDC Ground Parking", city: "Ahmedabad", area: "University Road", state: "Gujarat", coords: [23.0396, 72.566], available: 30, total: 100, price: "₹40/hr", address: "GMDC Ground, University Road", phone: "+91 79 4000 1012"},
  { id: 16, name: "Palladium Mall Parking", city: "Ahmedabad", area: "Thaltej", state: "Gujarat", coords: [23.0645, 72.5221], available: 80, total: 300, price: "₹50/hr", address: "Palladium Ahmedabad", phone: "+91 79 4000 1015"},
  { id: 19, name: "Motera Stadium Parking", city: "Ahmedabad", area: "Motera", state: "Gujarat", coords: [23.0918, 72.5977], available: 300, total: 1000, price: "₹100/hr", address: "Narendra Modi Stadium", phone: "+91 79 4000 1019"},
  { id: 20, name: "Nikol Parking", city: "Ahmedabad", area: "Nikol", state: "Gujarat", coords: [23.0446, 72.6683], available: 28, total: 90, price: "₹30/hr", address: "Nikol Circle", phone: "+91 79 4000 1021" },
  { id: 21, name: "Bopal Parking", city: "Ahmedabad", area: "Bopal", state: "Gujarat", coords: [23.0243, 72.5301], available: 18, total: 70, price: "₹40/hr", address: "Bopal Cross Road", phone: "+91 79 4000 1023" },
  { id: 22, name: "South Bopal Parking", city: "Ahmedabad", area: "South Bopal", state: "Gujarat", coords: [23.0206, 72.4687], available: 20, total: 80, price: "₹40/hr", address: "South Bopal Main Road", phone: "+91 79 4000 1024"},
  { id: 23, name: "Gota Parking" ,city: "Ahmedabad", area: "Gota", state: "Gujarat", coords: [23.1138, 72.5412], available: 24, total: 90, price: "₹30/hr", address: "Gota Cross Road", phone: "+91 79 4000 1025"},
  { id: 24, name: "Vastral Parking", city: "Ahmedabad", area: "Vastral", state: "Gujarat", coords: [22.9968, 72.6713], available: 26, total: 90, price: "₹30/hr", address: "Vastral Lake", phone: "+91 79 4000 1026" },
  { id: 25, name: "Prahlad Nagar Parking", city: "Ahmedabad", area: "Prahlad Nagar", state: "Gujarat", coords: [23.0109, 72.5101], available: 36, total: 120, price: "₹50/hr", address: "Prahlad Nagar Garden", phone: "+91 79 4000 1027"},
  { id: 26, name: "Shivranjani Parking", city: "Ahmedabad", area: "Satellite", state: "Gujarat", coords: [23.0243, 72.5312], available: 18, total: 60, price: "₹40/hr", address: "Shivranjani Cross Road", phone: "+91 79 4000 1028"},
  { id: 27, name: "Nehru Bridge Parking", city: "Ahmedabad", area: "Ashram Road", state: "Gujarat", coords: [23.0265, 72.5715], available: 22, total: 80, price: "₹40/hr", address: "Near Nehru Bridge", phone: "+91 79 4000 1029"},
  { id: 28, name: "RTO Circle Parking", city: "Ahmedabad", area: "RTO Circle", state: "Gujarat", coords: [23.0687, 72.5819], available: 16, total: 55, price: "₹30/hr", address: "RTO Circle", phone: "+91 79 4000 1030"}
];

const cityCenters = {
  Ahmedabad: [23.0225, 72.5714],
};

const parkingIcons = {
  available: L.divIcon({
    className: 'parking-icon parking-icon-available',
    html: '<div></div>',
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -30],
  }),
  limited: L.divIcon({
    className: 'parking-icon parking-icon-limited',
    html: '<div></div>',
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -30],
  }),
  full: L.divIcon({
    className: 'parking-icon parking-icon-full',
    html: '<div></div>',
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -30],
  }),
  nearest: L.divIcon({
    className: 'parking-icon parking-icon-nearest',
    html: '<div></div>',
    iconSize: [34, 34],
    iconAnchor: [17, 34],
    popupAnchor: [0, -34],
  }),
};

let searchMap;
let searchMarkers = [];

function initializeMap() {
  if (userMap) return;

  userMap = L.map('userMap', {
    zoomControl: false,
    attributionControl: false,
  }).setView([23.0225, 72.5714], 12);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
  }).addTo(userMap);

  userMarker = L.marker([23.0225, 72.5714], { opacity: 0 });
}

function initializeSearchMap() {
  if (searchMap) return;

  searchMap = L.map('searchMap', {
    zoomControl: false,
    attributionControl: false,
  }).setView([23.0225, 72.5714], 12);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
  }).addTo(searchMap);
}

document.addEventListener('DOMContentLoaded', () => {
  initializeMap();
  initializeSearchMap();
  startLocationWatch();
});

function updateMapStatus(message, isError = false) {
  mapStatus.textContent = message;
  mapStatus.style.color = isError ? 'var(--occupied)' : 'var(--gray)';
}

function updateMapInfo(lat, lng, accuracy) {
  if (!lat || !lng) {
    mapInfo.textContent = '';
    return;
  }
  mapInfo.textContent = `Live coordinates: ${lat.toFixed(5)}, ${lng.toFixed(5)} — accuracy ±${Math.round(accuracy)} m`;
}

function getDistance([lat1, lon1], [lat2, lon2]) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatRouteUrl(lot) {
  const origin = currentLocation ? `${currentLocation[0]},${currentLocation[1]}` : `${cityCenters.Ahmedabad[0]},${cityCenters.Ahmedabad[1]}`;
  return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${lot.coords[0]},${lot.coords[1]}&travelmode=driving`;
}

function onLocationFound(e) {
  const radius = e.accuracy || 0;
  const { lat, lng } = e.latlng;
  currentLocation = [lat, lng];

  if (userMarker) {
    userMarker.setLatLng([lat, lng]).setOpacity(1).addTo(userMap);
  }

  if (userCircle) {
    userCircle.setLatLng([lat, lng]).setRadius(radius);
  } else {
    userCircle = L.circle([lat, lng], {
      radius,
      color: 'var(--available)',
      fillColor: 'rgba(52,211,153,0.18)',
      fillOpacity: 0.35,
      weight: 2,
    }).addTo(userMap);
  }

  userMap.setView([lat, lng], 14, { animate: true });
  updateMapStatus(`Live location active — accuracy ±${Math.round(radius)} m.`);
  updateMapInfo(lat, lng, radius);
  if (activeResults.length) {
    renderSearchResults(activeResults);
    updateSearchMap(activeResults, document.getElementById('city').value);
  }

  if (searchMap) {
    setTimeout(() => searchMap.invalidateSize(), 250);
  }
}

function onLocationError(e) {
  updateMapStatus(e.message || 'Unable to access location. Please allow location permissions.', true);
  updateMapInfo();
}

function startLocationWatch() {
  if (!navigator.geolocation) {
    updateMapStatus('Geolocation is not supported by your browser.', true);
    return;
  }

  if (watchId != null) {
    updateMapStatus('Live location is already enabled.');
    return;
  }

  updateMapStatus('Starting live location tracking...');
  watchId = navigator.geolocation.watchPosition(
    (position) => {
      const { latitude, longitude, accuracy } = position.coords;
      onLocationFound({ latlng: { lat: latitude, lng: longitude }, accuracy });
    },
    (error) => {
      let message = 'Unable to access location. Please allow location permissions.';
      if (error.code === error.PERMISSION_DENIED) {
        message = 'Location permission denied. Enable it in your browser settings and refresh.';
      } else if (error.code === error.POSITION_UNAVAILABLE) {
        message = 'Location unavailable. Try again in an open area.';
      } else if (error.code === error.TIMEOUT) {
        message = 'Location request timed out. Retry when ready.';
      }
      onLocationError({ message });
    },
    {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 5000,
    }
  );
}

function getMarkerIcon(lot) {
  if (lot.available === 0) return parkingIcons.full;
  if (lot.available <= 3) return parkingIcons.limited;
  return parkingIcons.available;
}

function normalizeText(value) {
  return value ? value.toString().toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() : '';
}

function levenshteinDistance(a, b) {
  const matrix = Array.from({ length: b.length + 1 }, () => []);
  for (let i = 0; i <= b.length; i += 1) matrix[i][0] = i;
  for (let j = 0; j <= a.length; j += 1) matrix[0][j] = j;

  for (let i = 1; i <= b.length; i += 1) {
    for (let j = 1; j <= a.length; j += 1) {
      const cost = a[j - 1] === b[i - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }

  return matrix[b.length][a.length];
}

function fuzzyMatches(field, query) {
  const text = normalizeText(field);
  const needle = normalizeText(query);
  if (!needle || !text) return false;
  if (text.includes(needle)) return true;

  const textWords = new Set(text.split(' '));
  const queryWords = needle.split(' ');

  if (queryWords.every((word) => [...textWords].some((textWord) => textWord.startsWith(word) || word.startsWith(textWord)))) {
    return true;
  }

  if (levenshteinDistance(text, needle) <= 1) return true;
  return queryWords.some((word) => [...textWords].some((textWord) => levenshteinDistance(textWord, word) <= 1));
}

function clearSearchMarkers() {
  searchMarkers.forEach((marker) => searchMap.removeLayer(marker));
  searchMarkers = [];
}

function sortByNearest(lots) {
  if (!currentLocation) return lots;
  return [...lots].sort((a, b) => getDistance(currentLocation, a.coords) - getDistance(currentLocation, b.coords));
}

function renderSearchResults(results) {
  parkingResults.innerHTML = '';
  if (!results.length) {
    parkingResults.innerHTML = '<div class="empty-state">No parking lots match your search. Try another city or area.</div>';
    return;
  }

  const nearestLot = currentLocation && results.length ? sortByNearest(results)[0] : null;

  results.forEach((lot) => {
    const distanceLabel = currentLocation ? `${getDistance(currentLocation, lot.coords).toFixed(1)} km away` : lot.address;
    const isNearest = nearestLot && lot.id === nearestLot.id;
    const card = document.createElement('article');
    card.className = `parking-card${isNearest ? ' nearest' : ''}`;
    card.innerHTML = `
      <div class="parking-card-head">
        <div>
          <h4>${lot.name}</h4>
          <p class="loc">${lot.area}, ${lot.city}</p>
        </div>
        <div class="card-badges">
          ${isNearest ? '<span class="nearest-tag"><i class="fa-solid fa-star"></i> Nearest</span>' : ''}
          <span class="avail-pill ${lot.available > 5 ? 'high' : lot.available > 0 ? 'low' : 'full'}">
            ${lot.available} available
          </span>
        </div>
      </div>
      <div class="parking-meta">
        <span><i class="fa-solid fa-location-dot"></i> ${distanceLabel}</span>
        <span><i class="fa-solid fa-indian-rupee-sign"></i> ${lot.price}</span>
        <span><i class="fa-solid fa-phone"></i> ${lot.phone}</span>
      </div>
      <div class="actions">
        <button class="btn btn-ghost route-btn">Navigate</button>
        <button class="btn btn-primary book-btn">Book Now</button>
      </div>
    `;

    card.querySelector('.route-btn').addEventListener('click', () => {
      window.open(formatRouteUrl(lot), '_blank');
    });
    card.querySelector('.book-btn').addEventListener('click', () => openBookingModal(lot));

    parkingResults.appendChild(card);
  });
}

function updateSearchMap(results, city) {
  clearSearchMarkers();
  if (!results.length) {
    searchMapStatus.textContent = 'No matching parking lots found for your search.';
    return;
  }

  const bounds = [];
  const nearestLot = currentLocation && results.length ? sortByNearest(results)[0] : null;

  results.forEach((lot) => {
    const lotDistance = currentLocation ? getDistance(currentLocation, lot.coords).toFixed(1) : null;
    const markerIcon = nearestLot && lot.id === nearestLot.id ? parkingIcons.nearest : getMarkerIcon(lot);

    const marker = L.marker(lot.coords, { icon: markerIcon }).addTo(searchMap).bindPopup(`
      <strong>${lot.name}</strong><br>
      ${lot.area}, ${lot.city}<br>
      ${lot.available} available • ${lot.price}<br>
      ${lotDistance ? `${lotDistance} km away<br>` : ''}
      <a href="${formatRouteUrl(lot)}" target="_blank" rel="noopener">Navigate</a>
    `);
    searchMarkers.push(marker);
    bounds.push(lot.coords);
  });

  const cityCenter = currentLocation ? (nearestLot ? nearestLot.coords : cityCenters[city] || results[0].coords) : (cityCenters[city] || results[0].coords);
  searchMap.setView(cityCenter, 12, { animate: true });

  if (bounds.length > 1) {
    searchMap.fitBounds(bounds, { padding: [48, 48] });
  }

  if (searchMap) {
    setTimeout(() => searchMap.invalidateSize(), 200);
  }

  searchMapStatus.textContent = `Found ${results.length} parking lot${results.length === 1 ? '' : 's'} in ${city}.`;
}

function openBookingModal(lot) {
  activeBookingLot = lot;
  document.getElementById('bookingModal').hidden = false;
  document.getElementById('modalLotName').textContent = `Book at ${lot.name}`;
  document.getElementById('bookLocation').value = `${lot.name}, ${lot.area}`;
  document.getElementById('bookDate').value = '';
  document.getElementById('bookTime').value = '';
  document.getElementById('duration').value = 2;
  document.getElementById('fullName').value = '';
  document.getElementById('mobile').value = '';
  document.getElementById('vehicleNumber').value = '';
  document.getElementById('bookVehicleType').value = 'Car';
  document.getElementById('estimateCost').textContent = '₹0';
  document.getElementById('bookingError').hidden = true;
}

function closeBookingModal() {
  document.getElementById('bookingModal').hidden = true;
}

function openSuccessModal(details) {
  document.getElementById('bookingModal').hidden = true;
  document.getElementById('successModal').hidden = false;
  document.getElementById('outBookingId').textContent = details.id;
  document.getElementById('outBookingTime').textContent = details.time;
  document.getElementById('outBookingCost').textContent = details.cost;
}

function calculateEstimate(duration, pricePerHour) {
  const numeric = Number(pricePerHour.replace(/[^0-9.]/g, ''));
  return numeric * duration;
}

function updateBookingEstimate() {
  if (!activeBookingLot) return;
  const duration = Number(document.getElementById('duration').value) || 1;
  const estimate = calculateEstimate(duration, activeBookingLot.price);
  document.getElementById('estimateCost').textContent = `₹${estimate}`;
}

document.getElementById('duration').addEventListener('input', updateBookingEstimate);

function handleBookingSubmit(event) {
  event.preventDefault();
  if (!activeBookingLot) return;

  const fullName = document.getElementById('fullName').value.trim();
  const mobile = document.getElementById('mobile').value.trim();
  const vehicleNumber = document.getElementById('vehicleNumber').value.trim();
  const bookDate = document.getElementById('bookDate').value;
  const bookTime = document.getElementById('bookTime').value;
  const duration = Number(document.getElementById('duration').value);
  const errorEl = document.getElementById('bookingError');

  if (!fullName || !mobile.match(/^[6-9][0-9]{9}$/) || !vehicleNumber || !bookDate || !bookTime || duration < 1) {
    errorEl.textContent = 'Please fill all booking details correctly before confirming.';
    errorEl.hidden = false;
    return;
  }

  if (activeBookingLot.available < 1) {
    errorEl.textContent = 'Sorry, this lot is fully booked at the moment.';
    errorEl.hidden = false;
    return;
  }

  activeBookingLot.available -= 1;
  renderSearchResults(activeResults);
  updateSearchMap(activeResults, document.getElementById('city').value);

  const cost = `₹${calculateEstimate(duration, activeBookingLot.price)}`;
  const bookingId = `SPF-${Math.floor(Math.random() * 900000 + 100000)}`;
  const bookedAt = new Date();
  openSuccessModal({ id: bookingId, time: bookedAt.toLocaleString('en-IN', { hour12: true }), cost });
}

function handleSearch(event) {
  event.preventDefault();
  const city = document.getElementById('city').value;
  const area = document.getElementById('area').value.trim();
  const availableChecked = availableOnly.checked;

  if (!city) return;

  let results = parkingLots.filter((lot) => {
    const cityMatch = lot.city.toLowerCase() === city.toLowerCase();
    const searchText = area.toLowerCase();
    const areaMatch = !searchText || [lot.area, lot.name, lot.address, lot.state]
      .some((field) => fuzzyMatches(field, searchText));
    const availableMatch = !availableChecked || lot.available > 0;
    return cityMatch && areaMatch && availableMatch;
  });

  if (sortNearestBtn.classList.contains('active')) {
    results = sortByNearest(results);
  }

  activeResults = results;
  resultsToolbar.hidden = false;
  searchMapCard.hidden = false;
  resultsCount.textContent = `${results.length} parking lot${results.length === 1 ? '' : 's'} found`;
  renderSearchResults(results);
  updateSearchMap(results, city);
  setTimeout(() => {
    if (searchMap) searchMap.invalidateSize();
  }, 250);
}

locateBtn.addEventListener('click', () => {
  if (watchId != null) {
    updateMapStatus('Live location tracking is already enabled.');
    return;
  }
  startLocationWatch();
});

document.getElementById('bookingForm').addEventListener('submit', handleBookingSubmit);
document.getElementById('closeBooking').addEventListener('click', closeBookingModal);
document.getElementById('closeSuccess').addEventListener('click', () => {
  document.getElementById('successModal').hidden = true;
});

searchForm.addEventListener('submit', handleSearch);
availableOnly.addEventListener('change', handleSearch);
sortNearestBtn.addEventListener('click', function () {
  this.classList.toggle('active');
  handleSearch(new Event('submit', { cancelable: true, bubbles: true }));
});

updateMapStatus('Live user location will activate when you allow browser permissions.');
