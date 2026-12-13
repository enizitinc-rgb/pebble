// Sample catalogue (mock). Prices in INR. Bundle = paperback + eBook at a saving.
export const AGE_GROUPS = [
  { id: "2-3", label: "Ages 2–3" },
  { id: "4-5", label: "Ages 4–5" },
  { id: "6-7", label: "Ages 6–7+" },
];
const b = (o) => ({ ...o, bundle: o.paperback + o.ebook - 70 });
export const BOOKS = [
  b({ id: "moo", accent: "#D9663F", age: "2-3", title: "Moo Says Hello", author: "Anita Rao", paperback: 299, ebook: 129, bg: "#E9B44C", fg: "#1C1B18", motif: "sun", interest: "animals", skill: "words", blurb: "A shy calf learns every sound on the farm." }),
  b({ id: "rain", age: "2-3", title: "Pebble’s First Rain", author: "Kabir Menon", paperback: 299, ebook: 129, bg: "#3F6F8C", fg: "#FAF9F6", motif: "wave", interest: "monsoon", skill: "words", blurb: "Splash, drip, puddle: a first monsoon in rhyme." }),
  b({ id: "mango", age: "2-3", title: "Round & Round the Mango", author: "Sunaina Iyer", paperback: 329, ebook: 139, bg: "#B9502D", fg: "#FAF9F6", motif: "dots", interest: "family", skill: "counting", blurb: "Count one to five around a summer mango tree." }),
  b({ id: "band", age: "4-5", title: "The Monsoon Marching Band", author: "Rohan Desai", paperback: 379, ebook: 159, bg: "#3F6B5B", fg: "#FAF9F6", motif: "wave", interest: "monsoon", skill: "reading", blurb: "Frogs, drums and one very loud umbrella." }),
  b({ id: "dadi", age: "4-5", title: "Dadi’s Night Garden", author: "Meera Pillai", paperback: 399, ebook: 169, bg: "#2F3A5C", fg: "#F4D58D", motif: "sun", interest: "family", skill: "reading", blurb: "Grandmother’s garden wakes up after dark." }),
  b({ id: "crow", age: "4-5", title: "Why Is the Crow Late?", author: "Vikram Nair", paperback: 379, ebook: 159, bg: "#E7A8A0", fg: "#1C1B18", motif: "dots", interest: "animals", skill: "counting", blurb: "Eight small mysteries on the way to school." }),
  b({ id: "clock", age: "6-7", title: "The Clockmaker of Jaipur Lane", author: "Ishita Bose", paperback: 449, ebook: 189, bg: "#8C2F39", fg: "#F6E7C8", motif: "arch", interest: "mystery", skill: "reading", blurb: "Every clock in the lane stopped at 4:10." }),
  b({ id: "map", accent: "#D9663F", age: "6-7", title: "Meera and the Map of Nowhere", author: "Tara Krishnan", paperback: 429, ebook: 179, bg: "#C9D6B5", fg: "#1C1B18", motif: "arch", interest: "family", skill: "counting", blurb: "A treasure map that only works with logic." }),
  b({ id: "tank", age: "6-7", title: "The Tiny Detective of Tank Road", author: "Arjun Sethi", paperback: 449, ebook: 189, bg: "#1F5E78", fg: "#FAF9F6", motif: "dots", interest: "animals", skill: "words", blurb: "Who keeps borrowing the neighbourhood’s chappals?" }),
];
export const inr = (n) => "₹" + n.toLocaleString("en-IN");
