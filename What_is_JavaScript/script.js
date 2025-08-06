const subjects = [
  "The cat",
  "A robot",
  "My neighbor",
  "An alien",
  "This banana",
];
const verbs = [
  "danced with",
  "teleported",
  "argued about",
  "painted",
  "screamed at",
];
const objects = [
  "a toaster",
  "the moon",
  "a jellyfish",
  "a taco",
  "my homework",
];

function getRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateSentence() {
  const sentence = `${getRandom(subjects)} ${getRandom(verbs)} ${getRandom(objects)}.`;
  console.log(sentence);
}

generateSentence();
