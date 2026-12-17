const steps = {
  sketch_flow_: ["Tap Install","Tap Open","Tap Continue on the welcome screen","Tap Enable next to Floating Shortcut","Find SketchFlow in the list","Turn on the SketchFlow switch","Tap Enable next to Drawing Engine","Open Installed apps","Tap SketchFlow","If access is denied, tap Close","Press and hold the app icon","Tap the info (i) button","Tap the three dots at the top","Choose Allow restricted settings","A confirmation message appears","Tap Enable on Drawing Engine again","Open Installed apps","Select SketchFlow","Turn on the switch","Tap Allow","Both permissions are on. Setup is done"],
  sketch_flow_use_: ["Tap Upload Image","Choose a photo from your gallery","Adjust the photo and tap Continue","Choose a drawing style","Set the options and speed","Position the image and confirm","Drawing complete"]
};

document.getElementById("enter").onclick = () => {
  document.getElementById("intro").classList.add("gone");
  document.body.classList.remove("locked");
};

const viewer = document.getElementById("viewer");
viewer.querySelector("button").onclick = () => viewer.close();

document.querySelectorAll(".strip").forEach(strip => {
  const prefix = strip.dataset.prefix;
  steps[prefix].forEach((text, i) => {
    const file = `${prefix}${i + 1}.jpg`;
    const fig = document.createElement("figure");
    fig.innerHTML = `<button><img src="images/${file}" alt="${text}" loading="lazy"></button><figcaption><b>Step ${i + 1}</b>${text}</figcaption>`;
    fig.querySelector("button").onclick = () => {
      viewer.querySelector("img").src = `images/${file}`;
      viewer.querySelector("p").textContent = `Step ${i + 1}: ${text}`;
      viewer.showModal();
    };
    strip.append(fig);
  });
  const [prev, next] = strip.nextElementSibling.children;
  prev.onclick = () => strip.scrollBy({ left: -240, behavior: "smooth" });
  next.onclick = () => strip.scrollBy({ left: 240, behavior: "smooth" });
});
