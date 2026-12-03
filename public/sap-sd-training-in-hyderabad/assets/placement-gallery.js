
const photos = [
    "Placement_Photos/AISHWARYA.png",
    "Placement_Photos/anupama.png",
    "Placement_Photos/KARTHICK.png",
    "Placement_Photos/KAVITHA.png",
    "Placement_Photos/MADHAN.png",
    "Placement_Photos/MOHAN KUMAR.png",
    "Placement_Photos/NAVEEN KUMAR.png",
    "Placement_Photos/NIKITHA.png",
    "Placement_Photos/NIRMAL.png",
    "Placement_Photos/PRABHU.png",
    "Placement_Photos/PRADEEP KUMAR.png",
    "Placement_Photos/RAMESH.png",
    "Placement_Photos/SAHANA.png",
    "Placement_Photos/SENTHIL KUMAR.png",
    "Placement_Photos/SIRI.png",
    "Placement_Photos/SIVAGURU.png",
    "Placement_Photos/vikash.png"
];

const track = document.getElementById("galleryTrack");

const images = [...photos, ...photos];

images.forEach(photo => {
    const img = document.createElement("img");
    img.src = photo;
    img.alt = "SV CurioTech placed student";
    track.appendChild(img);
});

