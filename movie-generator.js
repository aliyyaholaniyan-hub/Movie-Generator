// movie-generator.js
const genres = ['Action', 'Romance', 'Sci-Fi', 'Horror', 'Comedy'];
const settings = ['Futuristic City', 'Medieval Castle', 'Space Station', 'New York City', 'Tokyo'];
const characters = [
  { name: 'John', trait: 'brave', motivation: 'seeking revenge' },
  { name: 'Emily', trait: 'intelligent', motivation: 'seeking knowledge' },
  { name: 'David', trait: 'charismatic', motivation: 'seeking power' },
  // ...
];

const plotTwists = [
  'Betrayal by a trusted friend',
  'Hidden treasure revealed',
  'Unexpected ally joins the team',
  // ...
];

function generateMovieIdea() {
  const genre = genres[Math.floor(Math.random() * genres.length)];
  const setting = settings[Math.floor(Math.random() * settings.length)];
  const character1 = characters[Math.floor(Math.random() * characters.length)];
  const character2 = characters[Math.floor(Math.random() * characters.length)];
  const plotTwist = plotTwists[Math.floor(Math.random() * plotTwists.length)];
  const title = `${genre} in ${setting}`;

  const movieIdea = `
    <h2>${title}</h2>
    <p>Genre: ${genre}</p>
    <p>Setting: ${setting}</p>
    <p>Characters:</p>
    <ul>
      <li>${character1.name} (${character1.trait}) - ${character1.motivation}</li>
      <li>${character2.name} (${character2.trait}) - ${character2.motivation}</li>
    </ul>
    <p>Plot Twist: ${plotTwist}</p>
  `;

  document.getElementById('movie-idea').innerHTML = movieIdea;
}

document.getElementById('generate-btn').addEventListener('click', generateMovieIdea)