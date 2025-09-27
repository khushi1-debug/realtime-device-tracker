const socket = io()   // connects client to server

// console.log("Hello")

if(navigator.geolocation){
    navigator.geolocation.watchPosition((position)=>{
        const { latitude, longitude } = position.coords;
        socket.emit("send-location", {latitude, longitude})
    }, 
    (error) =>{
     console.error(error)
    },
    {
        enableHighAccuracy: true,
        timeout: 5000, //5000ms = 5s
        maximumAge: 0
    }
  )
}

map = L.map("map").setView([0,0], 15)

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "my Home Location"
}).addTo(map)

const markers = {}

socket.on("receive-location", (data)=>{
    const {id, latitude, longitude} = data
    map.setView([latitude,longitude])
    if(markers[id]){
        markers[id].setLatLng([latitude, longitude])
    }
    else
        markers[id] = L.marker([latitude,longitude]).addTo(map)
})

socket.on("user-disconnected", (id)=>{
    if(marker[id]){
        map.removeLayer(markers[id])
        delete markers[id]
    }
})