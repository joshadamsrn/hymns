const tracks = [
  {
    title: "The Spirit of God",
    artist: "Josh Adams - 2008",
    file: "audio/1-01 The Spirit Of God.mp3",
    cover: "images/hymns-cover.jpeg"
  },
  {
    title: "I Love to See the Temple",
    artist: "Josh Adams - 2008",
    file: "audio/1-02 I Love To See The Temple.mp3",
    cover: "images/hymns-cover.jpeg"
  },
  {
    title: "Because I Have Been Given Much",
    artist: "Josh Adams - 2008",
    file: "audio/1-03 Because I Have Been Given Much.mp3",
    cover: "images/hymns-cover.jpeg"
  },
  {
    title: "Child's Prayer",
    artist: "Josh Adams - 2008",
    file: "audio/1-04 Child's Prayer.mp3",
    cover: "images/hymns-cover.jpeg"
  },
  {
    title: "Families Are Forever",
    artist: "Josh Adams - 2008",
    file: "audio/1-05 Families Are Forever.mp3",
    cover: "images/hymns-cover.jpeg"
  },
  {
    title: "I Know That My Redeemer Livers",
    artist: "Josh Adams - 2008",
    file: "audio/1-06 I Know That My Redeemer Lives.mp3",
    cover: "images/hymns-cover.jpeg"
  },
  {
    title: "Abide with Me",
    artist: "Josh Adams - 2008",
    file: "audio/1-07 Abide With Me.mp3",
    cover: "images/hymns-cover.jpeg"
  },
  {
    title: "I Believe in Christ",
    artist: "Josh Adams - 2008",
    file: "audio/1-08 I Believe In Christ.mp3",
    cover: "images/hymns-cover.jpeg"
  },
  {
    title: "Army of Hellman",
    artist: "Josh Adams - 2008",
    file: "audio/1-09 Armys Of Helaman.mp3",
    cover: "images/hymns-cover.jpeg"
  },
  {
    title: "I Am a Child of God",
    artist: "Josh Adams - 2008",
    file: "audio/1-10 I Am A Child Of God.mp3",
    cover: "images/hymns-cover.jpeg"
  }
];

const audioPlayer = document.getElementById("audioPlayer");
const trackList = document.getElementById("trackList");
const trackTitle = document.getElementById("trackTitle");
const trackArtist = document.getElementById("trackArtist");
const coverArt = document.getElementById("coverArt");

function loadTrack(track, button) {
  audioPlayer.src = track.file;
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.artist;
  coverArt.src = track.cover;
  coverArt.alt = `${track.title} cover art`;

  document.querySelectorAll(".track-button").forEach(btn => btn.classList.remove("active"));
  if (button) button.classList.add("active");

  audioPlayer.play().catch(() => {
    // Browser may block autoplay until user interacts.
  });
}

tracks.forEach((track, index) => {
  const li = document.createElement("li");
  const button = document.createElement("button");
  button.className = "track-button";
  button.type = "button";
  button.innerHTML = `
    <span class="track-title">${track.title}</span>
    <span class="track-subtitle">${track.artist}</span>
  `;
  button.addEventListener("click", () => loadTrack(track, button));
  li.appendChild(button);
  trackList.appendChild(li);

  if (index === 0) {
    loadTrack(track, button);
  }
});
