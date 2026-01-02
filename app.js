// Firebase config (COMPAT STYLE)
const firebaseConfig = {
  apiKey: "AIzaSyBiSBBaGmcCzGfvdp3D20CmlEF9yj5liss",
  authDomain: "campus-bus-tracker-7084b.firebaseapp.com",
  projectId: "campus-bus-tracker-7084b",
  storageBucket: "campus-bus-tracker-7084b.appspot.com",
  messagingSenderId: "313751910670",
  appId: "1:313751910670:web:928949056f45c81acf7f5f"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();

// Google Map
let map;
let marker;

function initMap() {
  map = new google.maps.Map(document.getElementById("map"), {
    center: { lat: 13.0827, lng: 80.2707 },
    zoom: 12
  });

  marker = new google.maps.Marker({
    map: map
  });
}

// Make it global so Google can call it
window.initMap = initMap;


// Login
document.getElementById("loginBtn").addEventListener("click", () => {
  const provider = new firebase.auth.GoogleAuthProvider();

  auth.signInWithPopup(provider)
    .then(result => {
      alert("Login successful: " + result.user.displayName);
    })
    .catch(error => {
      alert(error.message);
      console.error(error);
    });
});

// Driver location sharing
function startSharing() {
  navigator.geolocation.watchPosition(pos => {
    const data = {
      lat: pos.coords.latitude,
      lng: pos.coords.longitude,
      timestamp: Date.now()
    };

    db.collection("bus").doc("live").set(data);
  });

  document.getElementById("busStatus").innerText = "Active";
}

// Status
function setStatus(status) {
  db.collection("bus").doc("status").set({ status });
  document.getElementById("busStatus").innerText = status;
}

// Listen for live updates
db.collection("bus").doc("live").onSnapshot(doc => {
  if (!doc.exists) return;
  const { lat, lng } = doc.data();
  marker.setPosition({ lat, lng });
  map.setCenter({ lat, lng });
});
