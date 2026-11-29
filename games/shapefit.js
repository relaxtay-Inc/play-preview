// Shape Fit (Relaxtay Play): a tangram card game. Each card shows a dark silhouette (a boat, a cat, a palm tree...).
// Fit all 7 classic tangram pieces into it: drag to move, tap a piece to turn it, Flip mirrors the parallelogram.
// Every card was built from a real arrangement of the 7 pieces, so it always has a solution (stored for the hint).
// Modes: solo for best time over 5 cards, race Relaxtay (first to 3 cards), 2 players on one tablet. Engine on stage._sf.
const CARDS = {"pic":[["House",[["L",1,0,0,4],["L",1,0,2,0],["S",3,0,2,0],["Q",0,0,2,2],["M",3,0,4,2],["P",1,0,4,4],["S",0,0,6,4]]],["Sailboat",[["M",2,0,0,0],["L",1,0,2,0],["Q",0,0,2,2],["L",0,0,2,4],["S",3,0,4,2],["P",0,0,6,0],["S",3,0,6,0]]],["Candle",[["S",2,0,0,0],["Q",0,0,2,0],["L",0,0,2,2],["L",2,0,2,2],["M",0,0,2,6],["P",0,0,4,0],["S",3,0,4,0]]],["Rocket",[["L",1,0,0,0],["L",3,0,2,2],["M",0,0,2,6],["S",0,0,4,0],["P",0,1,4,0],["Q",0,0,4,2],["S",1,0,4,4]]],["Fir tree",[["L",1,0,0,2],["S",1,0,0,4],["Q",0,0,2,0],["S",3,0,2,4],["M",0,0,2,6],["L",0,0,4,2],["P",0,1,4,4]]],["Bed",[["S",1,0,0,0],["L",3,0,0,0],["Q",0,0,0,4],["M",0,0,2,2],["P",0,1,4,2],["L",2,0,6,0],["S",0,0,8,0]]],["Chair",[["Q",0,0,0,0],["L",0,0,0,2],["M",1,0,0,4],["P",1,1,0,6],["S",3,0,0,8],["L",2,0,2,0],["S",0,0,4,0]]],["Gem",[["L",2,0,0,0],["L",1,0,0,4],["S",3,0,4,0],["Q",0,0,4,2],["S",0,0,4,4],["P",1,0,4,4],["M",3,0,6,2]]],["Square",[["L",0,0,0,0],["L",2,0,0,0],["M",0,0,4,0],["S",3,0,4,0],["Q",0,0,4,2],["P",1,0,6,0],["S",2,0,6,2]]],["Tent",[["M",0,0,0,0],["S",3,0,0,0],["L",1,0,0,2],["P",0,1,2,0],["S",2,0,4,0],["L",0,0,4,2],["Q",0,0,6,0]]],["Lamp",[["L",1,0,0,6],["M",0,0,2,0],["P",1,1,2,0],["S",3,0,2,2],["Q",0,0,2,4],["S",2,0,4,0],["L",0,0,4,6]]],["Mailbox",[["L",0,0,0,6],["L",2,0,0,6],["S",0,0,2,0],["M",1,0,2,0],["P",1,1,2,2],["S",3,0,2,4],["Q",0,0,4,6]]],["Cat",[["L",2,0,2,0],["L",0,0,2,0],["M",1,0,0,1],["P",0,0,2,4],["Q",0,0,4,6],["S",1,0,2,6],["S",0,0,6,1]]],["Rabbit",[["L",3,0,2,0],["L",1,0,2,4],["M",3,0,4,6],["P",0,0,2,0],["Q",0,0,0,1],["S",1,0,0,3],["S",3,0,6,7]]],["Swan",[["L",0,0,2,1],["L",2,0,2,1],["M",3,0,6,1],["P",1,1,0,0],["Q",0,0,1,5],["S",1,0,6,1],["S",0,0,1,7]]],["Runner",[["L",3,0,5,9],["L",1,0,3,7],["Q",0,0,4,5],["P",1,1,2,2],["M",1,0,0,0],["S",2,0,5,3],["S",0,0,7,2]]],["Bird",[["L",0,0,5,0],["L",2,0,5,0],["M",1,0,3,0],["P",0,0,0,1],["Q",0,0,9,3],["S",0,0,5,4],["S",3,0,9,1]]],["Palm tree",[["L",0,0,9,8],["Q",0,0,7,9],["L",2,0,3,6],["M",3,0,6,3],["P",1,1,5,0],["S",0,0,2,9],["S",1,0,0,8]]],["Pool chair",[["L",2,0,0,3],["L",3,0,4,0],["M",0,0,6,2],["P",0,1,8,2],["Q",0,0,10,0],["S",1,0,4,0],["S",2,0,10,2]]],["Camel",[["L",3,0,2,3],["L",1,0,3,4],["M",1,0,1,0],["P",1,1,7,5],["Q",0,0,5,2],["S",2,0,0,4],["S",1,0,2,7]]],["Cactus",[["L",3,0,3,0],["L",0,0,0,4],["M",0,0,6,3],["P",0,1,2,4],["Q",0,0,3,6],["S",1,0,3,0],["S",1,0,3,8]]],["Umbrella",[["L",0,0,6,6],["L",2,0,2,4],["M",3,0,5,1],["P",0,0,4,0],["Q",0,0,4,8],["S",0,0,2,6],["S",1,0,0,6]]],["Duck",[["L",1,0,2,1],["L",3,0,2,1],["Q",0,0,6,4],["P",1,1,6,0],["M",0,0,5,6],["S",3,0,6,2],["S",2,0,0,2]]],["Turtle",[["L",1,0,1,1],["L",3,0,0,0],["M",3,0,5,2],["P",0,0,5,2],["Q",0,0,2,4],["S",1,0,0,4],["S",0,0,5,0]]],["Whale",[["L",2,0,2,0],["L",0,0,2,0],["M",1,0,0,0],["P",1,1,6,0],["Q",0,0,8,1],["S",3,0,6,2],["S",1,0,6,0]]],["Dog",[["L",1,0,3,4],["L",3,0,2,3],["M",1,0,1,0],["P",1,0,0,6],["Q",0,0,7,7],["S",0,0,9,8],["S",1,0,7,9]]],["Horse",[["L",3,0,2,3],["L",1,0,3,4],["Q",0,0,7,7],["P",0,0,7,9],["M",1,0,1,0],["S",3,0,7,5],["S",1,0,0,5]]],["Hut",[["L",0,0,2,0],["L",2,0,2,0],["M",0,0,1,4],["P",0,1,3,4],["Q",0,0,6,0],["S",1,0,0,0],["S",0,0,8,0]]],["Teapot",[["L",2,0,1,1],["L",0,0,0,2],["M",0,0,1,5],["P",0,1,3,5],["Q",0,0,5,3],["S",3,0,5,1],["S",2,0,2,0]]],["Heart",[["L",2,0,0,0],["L",1,0,2,4],["M",3,0,6,3],["P",0,0,0,4],["Q",0,0,4,2],["S",3,0,0,4],["S",3,0,4,0]]],["Star",[["L",3,0,4,1],["L",0,0,4,5],["M",1,0,5,0],["P",1,1,2,0],["Q",0,0,2,4],["S",2,0,0,4],["S",2,0,7,4]]],["Crown",[["L",0,0,4,0],["L",1,0,0,0],["M",3,0,1,1],["P",1,0,5,1],["Q",0,0,7,1],["S",1,0,7,3],["S",2,0,3,3]]],["Ice cream",[["L",2,0,1,3],["L",0,0,2,2],["M",3,0,5,4],["P",0,0,1,7],["Q",0,0,3,0],["S",1,0,3,7],["S",2,0,0,4]]],["Bell",[["L",0,0,0,2],["L",2,0,1,1],["M",0,0,1,5],["P",1,0,3,5],["Q",0,0,1,7],["S",3,0,1,5],["S",3,0,2,0]]],["Mushroom",[["L",2,0,2,4],["L",0,0,2,4],["Q",0,0,3,2],["P",1,0,6,4],["M",1,0,0,3],["S",2,0,3,0],["S",0,0,3,0]]],["Key",[["L",2,0,0,0],["L",3,0,4,0],["M",1,0,7,1],["P",1,0,9,1],["Q",0,0,3,4],["S",1,0,1,4],["S",2,0,10,2]]],["Car",[["L",0,0,2,2],["Q",0,0,0,2],["L",2,0,2,2],["M",3,0,6,2],["P",0,0,5,1],["S",1,0,7,3],["S",2,0,1,0]]],["Lighthouse",[["L",1,0,0,0],["L",3,0,0,0],["M",0,0,1,4],["P",0,0,0,5],["Q",0,0,1,7],["S",0,0,2,9],["S",3,0,3,7]]],["Arrow",[["L",1,0,5,2],["L",3,0,4,1],["M",3,0,9,2],["P",0,0,9,2],["Q",0,0,2,2],["S",3,0,8,0],["S",1,0,0,3]]],["Hat",[["L",0,0,3,3],["L",2,0,3,3],["Q",0,0,3,1],["P",0,1,5,1],["M",1,0,1,0],["S",0,0,5,1],["S",0,0,0,1]]],["Penguin",[["L",1,0,0,0],["L",3,0,0,0],["M",0,0,1,4],["P",0,0,0,5],["Q",0,0,1,7],["S",0,0,3,7],["S",0,0,4,2]]],["Owl",[["L",0,0,0,2],["L",2,0,1,1],["Q",0,0,2,5],["P",1,0,0,5],["M",2,0,0,0],["S",1,0,2,0],["S",3,0,4,6]]],["Bottle",[["L",0,0,0,2],["L",2,0,0,2],["M",0,0,0,6],["P",1,0,1,7],["Q",0,0,0,0],["S",0,0,2,0],["S",2,0,2,0]]],["Tree",[["L",0,0,2,4],["L",2,0,2,4],["M",1,0,0,3],["P",1,1,0,5],["Q",0,0,2,2],["S",2,0,2,0],["S",0,0,2,0]]],["Kite",[["L",3,0,2,2],["L",1,0,0,6],["M",1,0,2,0],["P",1,1,4,2],["Q",0,0,0,4],["S",0,0,4,6],["S",2,0,0,2]]],["Anchor",[["L",2,0,0,0],["L",3,0,4,0],["Q",0,0,3,4],["P",0,0,2,6],["M",0,0,1,8],["S",0,0,0,4],["S",1,0,6,4]]],["Cottage",[["L",3,0,4,0],["L",1,0,0,2],["M",0,0,4,4],["P",0,0,4,0],["Q",0,0,2,0],["S",1,0,6,2],["S",3,0,4,4]]],["Bridge",[["L",2,0,6,1],["L",0,0,4,3],["Q",0,0,2,3],["P",1,1,0,0],["M",3,0,0,2],["S",0,0,9,0],["S",1,0,0,0]]],["Bowling pin",[["L",3,0,0,1],["L",1,0,1,2],["M",0,0,0,5],["P",1,0,1,6],["Q",0,0,1,0],["S",2,0,1,8],["S",3,0,3,0]]],["Golf flag",[["L",0,0,3,10],["L",3,0,1,6],["M",1,0,0,3],["P",1,0,1,0],["Q",0,0,1,10],["S",0,0,1,0],["S",0,0,3,0]]],["Speedboat",[["L",0,0,8,0],["L",1,0,4,0],["M",3,0,6,2],["P",1,1,4,0],["Q",0,0,2,0],["S",2,0,0,0],["S",0,0,0,0]]]],"hard":[["Shape 1",[["L",0,0,6,0],["L",1,0,2,0],["S",2,0,6,2],["S",3,0,2,0],["Q",0,0,0,0],["P",0,0,0,2],["M",2,0,8,0]]],["Shape 2",[["L",1,0,2,1],["L",0,0,6,1],["S",3,0,2,1],["M",0,0,0,3],["P",0,1,8,1],["S",1,0,9,3],["Q",0,0,0,0]]],["Shape 3",[["L",0,0,0,2],["L",2,0,0,2],["Q",0,0,2,6],["S",2,0,0,6],["P",1,1,4,2],["M",1,0,4,0],["S",3,0,2,0]]],["Shape 4",[["L",0,0,0,4],["L",3,0,0,0],["P",1,1,2,0],["M",2,0,0,6],["S",1,0,2,6],["Q",0,0,0,8],["S",2,0,2,4]]],["Shape 5",[["L",2,0,1,0],["L",1,0,1,4],["M",0,0,1,0],["Q",0,0,5,4],["S",0,0,1,2],["S",3,0,5,1],["P",0,0,0,5]]],["Shape 6",[["L",1,0,3,0],["L",3,0,4,1],["S",2,0,2,1],["S",2,0,2,3],["M",0,0,0,3],["P",1,0,7,0],["Q",0,0,9,0]]],["Shape 7",[["L",1,0,3,2],["L",3,0,4,3],["Q",0,0,2,5],["P",0,0,4,0],["S",2,0,2,3],["S",3,0,2,1],["M",1,0,0,0]]],["Shape 8",[["L",1,0,0,0],["L",3,0,2,2],["P",1,1,4,1],["Q",0,0,3,6],["S",0,0,1,6],["M",1,0,5,0],["S",3,0,0,4]]],["Shape 9",[["L",0,0,5,2],["L",1,0,1,2],["Q",0,0,2,0],["P",0,1,4,0],["S",0,0,4,0],["S",2,0,6,0],["M",2,0,0,3]]],["Shape 10",[["L",2,0,1,1],["L",0,0,0,2],["M",2,0,0,0],["Q",0,0,1,5],["S",1,0,3,5],["P",0,0,0,7],["S",3,0,0,7]]],["Shape 11",[["L",0,0,0,6],["L",2,0,0,2],["S",0,0,2,2],["M",1,0,3,5],["P",1,0,1,7],["Q",0,0,3,0],["S",2,0,1,0]]],["Shape 12",[["L",3,0,2,4],["L",1,0,2,4],["M",1,0,0,5],["Q",0,0,0,3],["S",3,0,4,2],["P",1,1,4,0],["S",1,0,2,1]]],["Shape 13",[["L",1,0,1,2],["L",3,0,0,1],["Q",0,0,1,5],["S",3,0,3,5],["P",0,0,1,7],["M",2,0,1,0],["S",3,0,1,7]]],["Shape 14",[["L",1,0,1,0],["L",3,0,5,0],["Q",0,0,8,4],["S",1,0,4,4],["S",1,0,6,1],["P",0,0,2,4],["M",2,0,0,4]]],["Shape 15",[["L",0,0,4,2],["L",2,0,3,3],["S",1,0,2,3],["P",0,0,0,3],["M",2,0,0,1],["Q",0,0,4,0],["S",1,0,1,0]]],["Shape 16",[["L",1,0,5,1],["L",3,0,4,0],["Q",0,0,2,0],["M",1,0,2,2],["P",0,1,0,2],["S",0,0,5,4],["S",0,0,0,4]]],["Shape 17",[["L",2,0,0,0],["L",0,0,0,0],["Q",0,0,0,4],["P",1,1,4,1],["S",3,0,2,4],["S",3,0,4,3],["M",0,0,4,1]]],["Shape 18",[["L",2,0,3,1],["L",0,0,2,2],["P",0,0,3,5],["S",2,0,4,0],["S",2,0,2,0],["Q",0,0,0,5],["M",1,0,0,0]]],["Shape 19",[["L",3,0,2,1],["L",1,0,1,0],["Q",0,0,0,1],["S",0,0,0,3],["S",2,0,0,3],["M",1,0,5,2],["P",1,0,7,0]]],["Shape 20",[["L",2,0,4,0],["L",0,0,4,0],["Q",0,0,2,1],["M",0,0,0,3],["S",3,0,0,3],["S",2,0,2,3],["P",0,1,4,4]]],["Shape 21",[["L",2,0,1,1],["L",0,0,0,2],["P",1,1,5,2],["S",3,0,5,0],["S",1,0,5,2],["M",0,0,5,0],["Q",0,0,7,2]]],["Shape 22",[["L",2,0,4,0],["L",0,0,2,2],["M",2,0,2,0],["S",0,0,2,0],["S",1,0,5,4],["P",1,1,0,0],["Q",0,0,0,5]]],["Shape 23",[["L",1,0,5,0],["L",3,0,5,0],["S",2,0,3,0],["P",0,1,0,2],["M",0,0,1,0],["S",2,0,2,2],["Q",0,0,1,4]]],["Shape 24",[["L",0,0,2,4],["L",3,0,2,0],["M",1,0,5,1],["S",1,0,3,1],["Q",0,0,0,4],["P",1,0,4,4],["S",2,0,0,2]]],["Shape 25",[["L",1,0,1,4],["L",3,0,0,3],["P",0,0,0,2],["Q",0,0,4,2],["M",2,0,0,0],["S",1,0,2,2],["S",2,0,4,0]]],["Shape 26",[["L",2,0,3,0],["L",3,0,7,0],["P",0,1,2,1],["S",0,0,2,1],["S",1,0,9,2],["Q",0,0,0,0],["M",3,0,11,0]]],["Shape 27",[["L",2,0,0,0],["L",1,0,0,4],["Q",0,0,4,4],["P",0,0,0,6],["S",0,0,2,0],["M",3,0,4,0],["S",3,0,4,6]]],["Shape 28",[["L",0,0,3,2],["L",2,0,3,2],["S",0,0,7,2],["M",1,0,1,2],["Q",0,0,5,0],["S",0,0,2,1],["P",1,0,0,1]]],["Shape 29",[["L",2,0,1,3],["L",0,0,2,2],["P",0,1,2,0],["M",0,0,0,0],["S",1,0,0,2],["S",3,0,0,0],["Q",0,0,0,4]]],["Shape 30",[["L",0,0,1,5],["L",2,0,1,1],["S",2,0,2,6],["P",1,0,2,0],["Q",0,0,0,2],["S",3,0,0,0],["M",1,0,4,4]]],["Shape 31",[["L",0,0,3,0],["L",2,0,2,1],["S",1,0,1,0],["Q",0,0,2,5],["M",0,0,4,5],["P",1,1,0,3],["S",3,0,6,1]]],["Shape 32",[["L",2,0,5,2],["L",0,0,5,2],["Q",0,0,4,0],["M",0,0,1,2],["S",2,0,2,0],["S",3,0,0,0],["P",1,0,3,2]]],["Shape 33",[["L",3,0,5,0],["L",1,0,1,0],["P",0,0,0,1],["Q",0,0,6,4],["S",1,0,6,1],["M",3,0,0,1],["S",2,0,0,3]]],["Shape 34",[["L",1,0,1,1],["L",3,0,2,2],["P",1,0,5,1],["Q",0,0,0,4],["S",2,0,5,3],["S",2,0,0,2],["M",3,0,0,0]]],["Shape 35",[["L",1,0,0,1],["L",3,0,4,1],["S",3,0,0,1],["Q",0,0,0,3],["P",1,1,5,0],["S",3,0,7,2],["M",1,0,8,1]]],["Shape 36",[["L",1,0,3,2],["L",3,0,2,1],["P",0,1,3,0],["S",0,0,3,0],["M",1,0,0,2],["Q",0,0,2,5],["S",0,0,4,5]]],["Shape 37",[["L",0,0,2,0],["L",2,0,2,0],["S",1,0,2,4],["M",3,0,3,5],["S",0,0,4,4],["P",1,1,1,5],["Q",0,0,0,1]]],["Shape 38",[["L",3,0,4,0],["L",2,0,0,0],["M",0,0,5,1],["Q",0,0,2,4],["P",0,1,0,0],["S",1,0,5,4],["S",0,0,0,2]]],["Shape 39",[["L",0,0,2,6],["L",3,0,2,2],["Q",0,0,0,5],["S",2,0,2,8],["P",0,0,1,1],["S",1,0,0,8],["M",3,0,0,0]]],["Shape 40",[["L",2,0,3,2],["L",0,0,3,2],["Q",0,0,4,0],["S",2,0,2,0],["S",1,0,1,4],["M",3,0,7,2],["P",0,1,0,0]]]]};
const POLY = { L: [[0, 0], [4, 0], [0, 4]], M: [[0, 0], [4, 0], [2, 2]], S: [[0, 0], [2, 0], [0, 2]], Q: [[0, 0], [2, 0], [2, 2], [0, 2]], P: [[0, 0], [2, 0], [4, 2], [2, 2]] };
const TYPES = ['L', 'L', 'M', 'P', 'Q', 'S', 'S'], COL = ['#017785', '#015f6a', '#2b98a4', '#3fb1bd', '#01606b', '#7fd0d8', '#5fb3bc'];
const CEN = [[.5, 1 / 6], [5 / 6, .5], [.5, 5 / 6], [1 / 6, .5]];
export function tpoly(t, k, m) { let p = POLY[t].map(v => v.slice()); if (m) p = p.map(([x, y]) => [-x, y]); for (let i = 0; i < ((k % 4) + 4) % 4; i++) p = p.map(([x, y]) => [-y, x]);
  const mx = Math.min(...p.map(v => v[0])), my = Math.min(...p.map(v => v[1])); return p.map(([x, y]) => [x - mx, y - my]); }
function pip(x, y, p) { let ins = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [x1, y1] = p[j], [x2, y2] = p[i]; if ((y1 > y) !== (y2 > y) && x < x1 + (y - y1) * (x2 - x1) / (y2 - y1)) ins = !ins; } return ins; }
const QC = new Map();
export function quarters(t, k, m) { const key = t + k % 4 + m; if (QC.has(key)) return QC.get(key); const p = tpoly(t, k, m), out = [];
  const W = Math.max(...p.map(v => v[0])), H = Math.max(...p.map(v => v[1]));
  for (let i = 0; i < W; i++) for (let j = 0; j < H; j++) for (let q = 0; q < 4; q++) if (pip(i + CEN[q][0], j + CEN[q][1], p)) out.push([i, j, q]);
  QC.set(key, out); return out; }
const qk = (i, j, q) => (i + 64) * 4096 + (j + 64) * 4 + q;
export const qset = (t, k, m, x, y) => quarters(t, k, m).map(([i, j, q]) => qk(i + x, j + y, q));
const dims = (t, k, m) => { const p = tpoly(t, k, m); return [Math.max(...p.map(v => v[0])), Math.max(...p.map(v => v[1]))]; };
export function cardOf(c) { const [name, sol] = c, sil = new Set(); sol.forEach(([t, k, m, x, y]) => qset(t, k, m, x, y).forEach(q => sil.add(q)));
  const W = Math.max(...sol.map(([t, k, m, x]) => x + dims(t, k, m)[0])), H = Math.max(...sol.map(([t, k, m, x, y]) => y + dims(t, k, m)[1]));
  return { name, sol, sil, W, H }; }
const sameShape = (a, b) => { const A = qset(...a), B = new Set(qset(...b)); return A.length === B.size && A.every(q => B.has(q)); };
export function mount(stage, ctx) {
  const V = ctx.variant || {}, MODE = V.mode || 'solo', LV = V.level || 'medium', TWO = MODE === 'two', RACE = MODE === 'race', SOLO = MODE === 'solo';
  const OUTL = !!V.outlines, POOL = (V.pool === 'hard' ? CARDS.hard : CARDS.pic).slice(), NC = SOLO ? (V.cards || 5) : 5, TO = TWO ? 4 : 3, LIMIT = V.limit || 480, AIT = V.ai || 75;
  let SP = 1, alive = true, phase = 'intro', card = null, cardN = 0, raf = 0, lastT = 0, clock = 0, t0 = 0, cardAt = 0, hints = 0, penalty = 0;
  for (let i = POOL.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [POOL[i], POOL[j]] = [POOL[j], POOL[i]]; }
  const timers = new Set(); const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); if (alive) fn(); }, ms * SP); timers.add(t); return t; };
  const seatHTML = (k, rot) => `<div class="sf-seat${rot ? ' rot' : ''}" data-seat="${k}">${TWO ? `<div class="sf-hud"><div><small data-pname="${k}"><span class="nm-t">Player ${k + 1}</span></small><b class="sf-sc">0</b></div><div><small>Cards to win</small><b>${TO}</b></div></div>` : ''}
    <div class="sf-box"><canvas class="sf-cv" aria-label="A tangram card. Drag the pieces into the dark shape. Tap a piece to turn it."></canvas></div>
    <div class="sf-bar"><button class="sf-b" data-act="flip" aria-label="Flip the parallelogram">${FLIP}<span>Flip</span></button><button class="sf-b" data-act="reset" aria-label="Put all pieces back">${RESET}<span>Reset</span></button>${TWO ? '' : `<button class="sf-b" data-act="hint" aria-label="Hint: place one piece">${BULB}<span>Hint</span></button>`}</div></div>`;
  const hudH = TWO ? '' : SOLO ? `<div class="sf-hud"><div><small>Card</small><b id="sfA">1/${NC}</b></div><div><small>Time</small><b id="sfT">0:00</b></div><div><small>Best</small><b id="sfBest">${best() ? fmtT(best()) : '–'}</b></div></div>`
    : `<div class="sf-hud"><div><small>You</small><b id="sfA">0</b></div><div><small>Relaxtay</small><b id="sfB">0</b></div><div class="sf-ai"><small>Relaxtay</small><i><u id="sfP"></u></i></div></div>`;
  stage.innerHTML = `<style>
  .sf-wrap{display:flex;flex-direction:column;gap:8px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;position:relative}
  .sf-hud{display:flex;gap:8px}.sf-hud div{flex:1;background:var(--t50,#eef7f8);border-radius:12px;padding:6px 10px;display:flex;align-items:center;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .sf-hud b{font-size:18px;color:var(--brand-dd,#014b54);font-variant-numeric:tabular-nums}.sf-hud small{font-weight:700;color:var(--muted,#5b6b6e);font-size:12px}
  .sf-ai{flex:1.6!important}.sf-ai i{flex:1;height:12px;border-radius:6px;background:#d9eef0;overflow:hidden;display:block}.sf-ai u{display:block;height:100%;width:0;background:#0d1517;border-radius:6px;transition:width .3s}
  .sf-seat{display:flex;flex-direction:column;gap:8px;min-height:0}.sf-seat.rot{transform:rotate(180deg)}
  .sf-two{display:flex;flex-direction:column;gap:10px}.sf-two .sf-seat{flex:1}.sf-two .sf-mid{height:3px;border-radius:3px;background:var(--brand,#017785);opacity:.35}
  .sf-box{position:relative;width:100%;height:clamp(300px,calc(100svh - 360px),1000px);border-radius:20px;overflow:hidden;box-shadow:var(--sh,0 2px 10px rgba(0,0,0,.12));background:#eef7f8;touch-action:none}
  .sf-two .sf-box{height:auto;flex:1;min-height:200px}
  .sf-cv{display:block;width:100%;height:100%;touch-action:none}
  .sf-bar{display:flex;gap:8px;justify-content:center}
  .sf-b{flex:1;max-width:170px;min-height:58px;border:2px solid var(--t200,#b3dde2);background:#fff;border-radius:16px;display:flex;align-items:center;justify-content:center;gap:8px;font:800 15px Manrope,system-ui,sans-serif;color:var(--brand-dd,#014b54);touch-action:none;-webkit-tap-highlight-color:transparent}
  .sf-b svg{width:24px;height:24px}.sf-b.tdov{transform:scale(.95)}
  .sf-ov{position:absolute;inset:0;display:flex;align-items:flex-start;overflow:auto;padding:18px;background:rgba(13,21,23,.35);z-index:5;border-radius:20px}
  .sf-card{margin:min(6vh,60px) auto 0;background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.3);text-align:center;width:min(92%,440px)}
  .sf-card img{width:min(60%,210px);height:auto;display:block;margin:0 auto 10px}
  .sf-card h3{font-family:Gilda,Georgia,serif;font-size:27px;color:var(--ink,#0d1517);margin:4px 0 6px}.sf-card p{margin:0 0 14px;color:var(--ink2,#33464a);font-size:15px;line-height:1.42}
  .sf-card .k{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--brand,#017785);margin-bottom:2px}
  .sf-np{display:flex;gap:8px;margin:0 0 12px}.sf-n{flex:1;min-height:60px;border:2px solid var(--t200,#b3dde2);background:#fff;border-radius:14px;font:800 16px Manrope,system-ui,sans-serif;color:var(--ink,#0d1517);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;touch-action:none}.sf-n small{font-weight:700;font-size:11px;color:var(--muted,#5b6b6e)}.sf-n.on{border-color:var(--brand,#017785);background:var(--t100,#d9eef0);box-shadow:0 0 0 2px var(--brand,#017785)}
  .sf-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand,#017785);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:none}
  @media (max-width:600px){.sf-card{padding:16px 16px 14px;margin-top:4px}.sf-card img{width:130px}.sf-card h3{font-size:23px}.sf-card p{font-size:14px;margin-bottom:10px}.sf-ov{padding:10px}.sf-b{font-size:13px;min-height:56px}.sf-hud b{font-size:16px}}
  </style><div class="sf-wrap" id="sfW">${hudH}${TWO ? `<div class="sf-two" id="sfTwo">${seatHTML(1, true)}<div class="sf-mid"></div>${seatHTML(0, false)}</div>` : seatHTML(0, false)}
  <div class="sf-ov" id="sfO"><div class="sf-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">${TWO ? '2 players · one tablet' : RACE ? 'Race Relaxtay · first to ' + TO : 'Solo · ' + NC + ' cards'}</div><h3>Shape Fit</h3>
  <p>Each card shows a dark shape. Fit all 7 pieces into it with no gaps: drag a piece to move it, tap it to turn it, and tap Flip to mirror the slanted piece.${OUTL ? ' Easy cards show faint lines where each piece goes.' : ''}<br>${TWO ? `Both players solve the same card. First to finish takes it. First to ${TO} cards wins.` : RACE ? `Relaxtay solves the same card. Finish first to take it. First to ${TO} cards wins.` : `Solve ${NC} cards as fast as you can (${fmtT(LIMIT)} max). A hint places one piece and adds 20 seconds.`}</p>
  <div class="sf-np"><button class="sf-n${TWO ? '' : ' on'}" data-np="1">1 player<small>Solo or vs Relaxtay</small></button><button class="sf-n${TWO ? ' on' : ''}" data-np="2">2 players<small>Same tablet · for fun</small></button></div><button class="sf-go" id="sfGo">Start</button></div></div></div>`;
  const $ = s => stage.querySelector(s), WRAP = $('#sfW');
  const seats = [...stage.querySelectorAll('.sf-seat')].sort((a, b) => a.dataset.seat - b.dataset.seat).map(el => ({ el, k: +el.dataset.seat, rot: el.classList.contains('rot'), cv: el.querySelector('.sf-cv'), box: el.querySelector('.sf-box'),
    pcs: [], score: 0, flash: null, W: 0, H: 0, dpr: 1, L: null, name: TWO ? 'Player ' + (+el.dataset.seat + 1) : 'You', drag: new Map(), last: 6 }));
  seats.forEach(s => { s.X = s.cv.getContext('2d'); });
  let ai = RACE ? { score: 0, n: 0, next: 0, per: 0 } : null, NMC = null;
  if (TWO) import('../names.js' + new URL(import.meta.url).search).then(m => { if (!alive) return; NMC = m.players(stage, { game: 'shapefit', variant: V.id || 'two', seats: [{ name: 'Player 1', color: '#017785', label: 'Bottom half' }, { name: 'Player 2', color: '#1d2729', label: 'Top half (across the table)' }],
    onNames: n => { n.forEach((x, i) => { if (seats[i]) seats[i].name = x; }); m.paint(stage, n); } }); }).catch(e => console.error(e));
  function best() { try { return +localStorage.getItem('rp:shapefit:best:' + (V.id || LV)) || 0; } catch (e) { return 0; } }
  // ---- layout (world = card cells, y up, origin at the shape's bottom-left) ----
  function size() { for (const s of seats) { const r = s.cv.getBoundingClientRect(); s.dpr = Math.min(2, window.devicePixelRatio || 1); s.W = Math.max(200, r.width); s.H = Math.max(160, r.height); s.cv.width = Math.round(s.W * s.dpr); s.cv.height = Math.round(s.H * s.dpr); layout(s); } }
  function layout(s) { const cw = card ? card.W : 10, ch = card ? card.H : 10, top0 = 1.9;
    const cA = Math.min(s.W / Math.max(18.6, cw + 2), (s.H - 16) / (ch + top0 + .9 + 4 + .9 + 2 + .8));
    const cB = Math.min(s.W / Math.max(10.4, cw + 2), (s.H - 16) / (ch + top0 + .9 + 4 + .8 + 4 + .8 + 2 + .8));
    const three = cB > cA * 1.08, c = three ? cB : cA, trayH = three ? 4 + .8 + 4 + .8 + 2 : 4 + .9 + 2; const ox = (s.W - cw * c) / 2;
    const used = (ch + top0 + .9 + trayH + .8) * c, top = Math.max(8, (s.H - used) / 2), oy = top + (ch + top0 - .2) * c;
    const wx = sx => (sx - ox) / c, mid = wx(s.W / 2); let slots;
    if (three) { const r1 = -(1.3 + 4), r2 = r1 - .8 - 4, r3 = r2 - .8 - 2, x1 = mid - 4.4, x3 = mid - (3 * 2 + 2 * 1.3) / 2;
      slots = [[x1, r1, 4], [x1 + 4.8, r1, 4], [x1, r2, 4], [x1 + 4.8, r2, 4], [x3, r3, 2], [x3 + 3.3, r3, 2], [x3 + 6.6, r3, 2]]; }
    else { const r1 = -(1.3 + 4), r2 = r1 - .9 - 2, span = 4 * 4 + 3 * .8, x1 = mid - span / 2, x2 = mid - (3 * 2 + 2 * 1.4) / 2;
      slots = [[x1, r1, 4], [x1 + 4.8, r1, 4], [x1 + 9.6, r1, 4], [x1 + 14.4, r1, 4], [x2, r2, 2], [x2 + 3.4, r2, 2], [x2 + 6.8, r2, 2]]; }
    s.L = { c, ox, oy, slots, trayTop: oy + .95 * c }; s.pcs.forEach((p, i) => { if (!p.on && !p.free) home(s, p, i); }); }
  function home(s, p, i) { const sl = s.L.slots[i], [w, h] = dims(p.t, p.k, p.m); p.x = sl[0] + (sl[2] - w) / 2; p.y = sl[1] + (sl[2] - h) / 2 + (i < 4 ? 0 : 0); p.on = false; p.free = false; }
  function fitBox() { if (!alive) return; const top = document.querySelector('.top'), tab = document.querySelector('.tabbar'), topH = top ? top.getBoundingClientRect().height : 0,
      tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, vh = window.innerHeight;
    const hud = WRAP.querySelector(':scope > .sf-hud'), fixedOther = TWO ? 0 : (hud ? hud.getBoundingClientRect().height + 8 : 0) + seats[0].el.querySelector('.sf-bar').getBoundingClientRect().height + 8;
    const STE = document.getElementById('status'), stOff = STE ? Math.max(0, Math.min(80, WRAP.getBoundingClientRect().top - STE.getBoundingClientRect().top)) : 0, avail = vh - Math.max(tabH, __rpSafeB()) - (WRAP.getBoundingClientRect().top + window.scrollY) - 14;
    if (TWO) $('#sfTwo').style.height = Math.round(Math.max(600, avail)) + 'px'; else seats[0].box.style.height = Math.round(Math.max(340, Math.min(1000, avail - fixedOther))) + 'px';
    size(); }
  function scrollIn() { const top = document.querySelector('.top'), topH = top ? top.getBoundingClientRect().height : 0, STE = document.getElementById('status');
    const ref = STE && STE.getBoundingClientRect().bottom < WRAP.getBoundingClientRect().top + 2 && WRAP.getBoundingClientRect().top - STE.getBoundingClientRect().top < 80 ? STE : WRAP;
    const y = window.scrollY + ref.getBoundingClientRect().top - topH - 4; if (Math.abs(y - window.scrollY) > 4) window.scrollTo(0, Math.max(0, y)); }
  const RO = window.ResizeObserver ? new ResizeObserver(() => size()) : null; seats.forEach(s => RO && RO.observe(s.cv));
  const onResize = () => fitBox(); window.addEventListener('resize', onResize);
  // ---- pieces ----
  function deal(s) { s.pcs = TYPES.map((t, i) => ({ t, i, k: Math.floor(Math.random() * 4), m: t === 'P' && Math.random() < .5 ? 1 : 0, x: 0, y: 0, on: false, free: false, z: i, spin: 0 })); layout(s); }
  const occ = (s, except) => { const o = new Set(); s.pcs.forEach(p => { if (p.on && p !== except) qset(p.t, p.k, p.m, p.x, p.y).forEach(q => o.add(q)); }); return o; };
  function trySnap(s, p) { const [w, h] = dims(p.t, p.k, p.m); if (p.x + w < -1.5 || p.y + h < -1.5 || p.x > card.W + 1.5 || p.y > card.H + 1.5) return false;
    const o = occ(s, p); let bestC = null, bd = 9;
    for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++) { const X = Math.round(p.x) + dx, Y = Math.round(p.y) + dy, d = Math.hypot(X - p.x, Y - p.y); if (d > 1.7 || d >= bd) continue;
      const Q = qset(p.t, p.k, p.m, X, Y); if (Q.every(q => card.sil.has(q) && !o.has(q))) { bd = d; bestC = [X, Y]; } }
    if (!bestC) return false; p.x = bestC[0]; p.y = bestC[1]; p.on = true; p.free = false; p.pop = clock; return true; }
  function filled(s) { let n = 0; s.pcs.forEach(p => { if (p.on) n += quarters(p.t, p.k, p.m).length; }); return n === card.sil.size; }
  function turn(s, p) { const [w, h] = dims(p.t, p.k, p.m), cx = p.x + w / 2, cy = p.y + h / 2; p.k = (p.k + 1) % 4; const [w2, h2] = dims(p.t, p.k, p.m); p.x = cx - w2 / 2; p.y = cy - h2 / 2; p.spin = clock;
    p.on = false; if (inCard(p)) { p.free = true; trySnap(s, p); } else if (!p.free) { home(s, p, p.i); } check(s); }
  function flip(s) { const p = s.pcs.find(q => q.t === 'P'); if (!p) return; const [w, h] = dims(p.t, p.k, p.m), cx = p.x + w / 2, cy = p.y + h / 2; p.m = 1 - p.m; const [w2, h2] = dims(p.t, p.k, p.m); p.x = cx - w2 / 2; p.y = cy - h2 / 2; p.spin = clock;
    p.on = false; if (inCard(p)) { p.free = true; trySnap(s, p); } else if (!p.free) home(s, p, p.i); check(s); }
  const inCard = p => { const [w, h] = dims(p.t, p.k, p.m); return p.x + w / 2 > -1 && p.x + w / 2 < card.W + 1 && p.y + h / 2 > -1 && p.y + h / 2 < card.H + 1; };
  function hint(s) { if (phase !== 'play') return; const o = occ(s);
    // a solution slot whose quarters are all still uncovered and whose piece type is not already correctly placed there
    for (const sl of card.sol) { const Q = qset(...sl); if (Q.some(q => o.has(q))) continue;
      const p = s.pcs.filter(q => q.t === sl[0] && !q.on)[0] || s.pcs.filter(q => q.t === sl[0])[0]; if (!p) continue;
      p.k = sl[1]; p.m = sl[2]; p.x = sl[3]; p.y = sl[4]; p.on = true; p.free = false; p.pop = clock; p.z = ++zTop; hints++; if (SOLO) penalty += 20; ctx.status(SOLO ? 'Hint: one piece placed (+20 seconds)' : 'Hint: one piece placed'); check(s); return; }
    // nothing fits as is: take the pieces off and place the first one
    s.pcs.forEach((p, i) => { if (p.on) { p.on = false; home(s, p, i); } }); hint(s); }
  let zTop = 10;
  function check(s) { if (phase !== 'play' || !filled(s)) return; take(s); }
  // ---- rounds ----
  function nextCard() { const raw = POOL[(cardN) % POOL.length]; card = cardOf(raw); cardN++; cardAt = clock; seats.forEach(s => { s.flash = null; deal(s); }); phase = 'play';
    if (ai) { ai.n = 0; ai.per = AIT * (0.85 + Math.random() * .3) / 7; ai.next = clock + ai.per; prog(); }
    hud(); ctx.status(TWO ? `Card ${cardN}: ${card.name}` : `Card ${cardN}: ${card.name}. Fit all 7 pieces in the shape`); }
  function take(s) { phase = 'taken'; if (s) { s.score++; s.flash = { t: clock, win: true }; } seats.forEach(o => { if (o !== s) o.flash = { t: clock, win: false, by: s ? s.name : 'Relaxtay' }; });
    if (!s) ai.score++; hud();
    if (SOLO) { ctx.status(`${card.name} done!`); if (s.score >= NC) return later(() => end(true), 1000); return later(nextCard, 1100); }
    ctx.status(!s ? `Relaxtay finished the ${card.name} first.` : TWO ? `${s.name} takes the ${card.name}!` : `You finished the ${card.name} first! The card is yours.`);
    const sc = s ? s.score : ai.score; if (sc >= TO) return later(() => end(!!s, s), 1300); later(nextCard, 1500); }
  function end(won, s) { if (phase === 'over') return; phase = 'over'; const me = seats[0];
    if (SOLO) { const tt = Math.round(clock - t0 + penalty); if (won) { let nb = false; try { const b = best(); if (!b || tt < b) { localStorage.setItem('rp:shapefit:best:' + (V.id || LV), tt); nb = true; } } catch (e) { }
        ctx.status('All cards solved!'); ctx.win({ text: `You solved ${NC} cards in ${fmtT(tt)}${hints ? ` (${hints} hint${hints > 1 ? 's' : ''} included)` : ''}.${nb ? ' New best time!' : ''}`, score: tt }); }
      else { ctx.status('Time is up.'); ctx.lose({ title: 'Time is up', text: `You solved ${me.score} of ${NC} cards. Tap New game to try again.` }); } return; }
    if (TWO) { ctx.status(`${s.name} wins!`); ctx.win({ title: `${s.name} won!`, text: `${s.name} took ${s.score} cards to ${seats.find(o => o !== s).score}.` }); return; }
    if (won) { ctx.status('You win!'); ctx.win({ text: `You took ${me.score} cards to Relaxtay’s ${ai.score}.`, score: me.score }); }
    else { ctx.status('Relaxtay wins.'); ctx.lose({ title: 'Relaxtay wins', text: `Relaxtay took ${ai.score} cards to your ${me.score}. Tap New game to try again.` }); } }
  function hud() { if (TWO) { seats.forEach(s => { s.el.querySelector('.sf-sc').textContent = s.score; }); return; }
    if (SOLO) $('#sfA').textContent = Math.min(NC, seats[0].score + (phase === 'play' ? 1 : 0)) + '/' + NC; else { $('#sfA').textContent = seats[0].score; $('#sfB').textContent = ai.score; } }
  function prog() { const u = $('#sfP'); if (u) u.style.width = Math.round(ai.n / 7 * 100) + '%'; }
  // ---- input ----
  const W2S = (s, X, Y) => [s.L.ox + X * s.L.c, s.L.oy - Y * s.L.c];
  function local(s, x, y) { const r = s.cv.getBoundingClientRect(); return s.rot ? [r.right - x, r.bottom - y] : [x - r.left, y - r.top]; }
  function screen(s, x, y) { const r = s.cv.getBoundingClientRect(); return s.rot ? [r.right - x, r.bottom - y] : [r.left + x, r.top + y]; }
  function pick(s, lx, ly) { const X = (lx - s.L.ox) / s.L.c, Y = (s.L.oy - ly) / s.L.c; let best = null, bd = 1e9;
    for (const p of [...s.pcs].sort((a, b) => b.z - a.z)) { const poly = tpoly(p.t, p.k, p.m).map(([a, b]) => [a + p.x, b + p.y]);
      if (pip(X, Y, poly)) return p; const cx = poly.reduce((u, v) => u + v[0], 0) / poly.length, cy = poly.reduce((u, v) => u + v[1], 0) / poly.length, d = Math.hypot(cx - X, cy - Y); if (d < bd) { bd = d; best = p; } }
    return bd * s.L.c < Math.max(34, s.L.c * .9) ? best : null; }
  let GU = 0; const ghost = e => { if (performance.now() < GU && !stage.contains(e.target)) { e.preventDefault(); e.stopPropagation(); } }; document.addEventListener('click', ghost, true);
  const press = new Map();
  const onDown = e => { if (e.button > 0) return; const b = e.target.closest && e.target.closest('button'), cvEl = !b && e.target.closest && e.target.closest('.sf-cv'); if (!b && !cvEl) return;
    e.preventDefault(); const s = seats.find(q => q.el.contains(b || cvEl)); const rec = { b, s, x: e.clientX, y: e.clientY, moved: false, p: null }; press.set(e.pointerId, rec); b && b.classList.add('tdov');
    if (cvEl && s && phase === 'play') { const [lx, ly] = local(s, e.clientX, e.clientY), p = pick(s, lx, ly); if (p && ![...press.values()].some(r => r !== rec && r.p === p)) { rec.p = p; rec.ox = p.x - (lx - s.L.ox) / s.L.c; rec.oy = p.y - (s.L.oy - ly) / s.L.c; p.z = ++zTop; rec.wasOn = p.on; } }
    try { (cvEl || b).setPointerCapture(e.pointerId); } catch (_) { } };
  const onMove = e => { const r = press.get(e.pointerId); if (!r || !r.p) return; if (!r.moved && Math.hypot(e.clientX - r.x, e.clientY - r.y) < 10) return; r.moved = true; e.preventDefault();
    const s = r.s, [lx, ly] = local(s, e.clientX, e.clientY); r.p.on = false; r.p.free = true; r.p.x = (lx - s.L.ox) / s.L.c + r.ox; r.p.y = (s.L.oy - ly) / s.L.c + r.oy; };
  const onUp = e => { const r = press.get(e.pointerId); if (!r) return; press.delete(e.pointerId); GU = performance.now() + 600; r.b && r.b.classList.remove('tdov'); if (e.type === 'pointercancel') { if (r.p && r.moved) drop(r.s, r.p); return; }
    if (r.b) { if (Math.hypot(e.clientX - r.x, e.clientY - r.y) > 32) return; if (r.b.id === 'sfGo') { start(); return; } if (r.b.dataset.np) { const want = r.b.dataset.np === '2'; if (want !== TWO) location.hash = '#/g/shapefit/' + (want ? 'two' : 'medium'); return; } if (phase !== 'play') return; const a = r.b.dataset.act;
      if (a === 'flip') flip(r.s); else if (a === 'reset') { r.s.pcs.forEach((p, i) => { p.on = false; home(r.s, p, i); }); } else if (a === 'hint') hint(r.s); return; }
    if (!r.p) return; if (!r.moved) { turn(r.s, r.p); return; } drop(r.s, r.p); };
  function drop(s, p) { if (phase !== 'play') return; if (!trySnap(s, p)) { const [w, h] = dims(p.t, p.k, p.m); const [sx, sy] = W2S(s, p.x + w / 2, p.y + h / 2);
      if (sx < 0 || sx > s.W || sy < 0 || sy > s.H) home(s, p, p.i); else p.free = true; } check(s); }
  stage.addEventListener('pointerdown', onDown); window.addEventListener('pointermove', onMove, { passive: false }); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onUp);
  function start() { const o = $('#sfO'); if (o) o.remove(); fitBox(); scrollIn(); t0 = clock; seats.forEach(s => s.score = 0); if (ai) ai.score = 0; hints = 0; penalty = 0; nextCard(); }
  // ---- drawing ----
  function path(X, s, poly, x, y) { X.beginPath(); poly.forEach(([a, b], i) => { const [px, py] = W2S(s, a + x, b + y); i ? X.lineTo(px, py) : X.moveTo(px, py); }); X.closePath(); }
  function drawSeat(s) { const X = s.X, Lo = s.L; if (!Lo) return; X.setTransform(s.dpr, 0, 0, s.dpr, 0, 0); X.clearRect(0, 0, s.W, s.H);
    const g = X.createLinearGradient(0, 0, 0, s.H); g.addColorStop(0, '#eef7f8'); g.addColorStop(1, '#d9eef0'); X.fillStyle = g; X.fillRect(0, 0, s.W, s.H);
    if (!card) return; const c = Lo.c, k = Math.min(1, (clock - cardAt) / .35), e = 1 - Math.pow(1 - k, 3);
    // the card
    const [cx0, cy0] = W2S(s, -.7, card.H + 1.6), cw = (card.W + 1.4) * c, chh = (card.H + 2.3) * c;
    X.save(); X.globalAlpha = e; X.fillStyle = 'rgba(13,21,23,.12)'; rr(X, cx0 + 2, cy0 + 4, cw, chh, 16); X.fill(); X.fillStyle = '#fff'; rr(X, cx0, cy0, cw, chh, 16); X.fill();
    X.strokeStyle = '#017785'; X.lineWidth = 3; rr(X, cx0 + 5, cy0 + 5, cw - 10, chh - 10, 12); X.stroke();
    X.fillStyle = '#017785'; X.font = `800 ${Math.round(Math.max(11, Math.min(15, c * .42)))}px Manrope,system-ui,sans-serif`; X.textAlign = 'left'; X.textBaseline = 'top'; X.fillText(card.name.toUpperCase(), cx0 + 12, cy0 + 10);
    X.fillStyle = '#1d2729'; X.strokeStyle = '#1d2729'; X.lineWidth = 1.2; X.lineJoin = 'round';
    card.sol.forEach(([t, kk, m, x, y]) => { path(X, s, tpoly(t, kk, m), x, y); X.fill(); X.stroke(); });
    if (OUTL) { X.strokeStyle = 'rgba(255,255,255,.32)'; X.lineWidth = 1.5; card.sol.forEach(([t, kk, m, x, y]) => { path(X, s, tpoly(t, kk, m), x, y); X.stroke(); }); }
    X.restore();
    // tray
    const ty = Lo.trayTop; X.fillStyle = 'rgba(255,255,255,.55)'; rr(X, 8, ty, s.W - 16, s.H - ty - 8, 16); X.fill();
    // pieces
    for (const p of [...s.pcs].sort((a, b) => (a.on === b.on ? a.z - b.z : a.on ? -1 : 1))) { const poly = tpoly(p.t, p.k, p.m), sp = Math.min(1, (clock - p.spin) / .18), sc = p.pop && clock - p.pop < .25 ? 1 + Math.sin((clock - p.pop) / .25 * Math.PI) * .06 : 1;
      const [w, h] = dims(p.t, p.k, p.m); const [mx, my] = W2S(s, p.x + w / 2, p.y + h / 2);
      X.save(); X.translate(mx, my); X.scale(sc, sc); if (sp < 1) X.rotate(-(1 - sp) * Math.PI / 2 * -1); X.translate(-mx, -my);
      const dragging = [...press.values()].some(r => r.p === p && r.moved);
      if (dragging) { X.shadowColor = 'rgba(13,21,23,.35)'; X.shadowBlur = 14; X.shadowOffsetY = 6; }
      path(X, s, poly, p.x, p.y); X.fillStyle = COL[p.i]; X.globalAlpha = p.on || dragging || !p.free ? 1 : .82; X.fill(); X.shadowColor = 'transparent';
      X.globalAlpha = 1; X.strokeStyle = '#ffffff'; X.lineWidth = Math.max(2, c * .09); X.lineJoin = 'round'; X.stroke();
      if (p.t === 'P') { X.fillStyle = 'rgba(255,255,255,.55)'; const v = poly.reduce((u, q) => [u[0] + q[0] / 4, u[1] + q[1] / 4], [0, 0]); const [a, b] = W2S(s, v[0] + p.x, v[1] + p.y); X.beginPath(); X.arc(a, b, Math.max(3, c * .16), 0, Math.PI * 2); X.fill(); }
      X.restore(); }
    if (s.flash) flashOver(X, { x: cx0, y: cy0, w: cw, h: chh }, s.flash); }
  function flashOver(X, R, F) { const k = clock - F.t; if (k > 1.6) return; const a = Math.min(1, k * 6) * (k > 1.2 ? Math.max(0, (1.6 - k) / .4) : 1);
    X.save(); X.globalAlpha = a * .9; X.fillStyle = F.win ? 'rgba(1,119,133,.9)' : 'rgba(13,21,23,.75)'; rr(X, R.x, R.y, R.w, R.h, 16); X.fill(); X.globalAlpha = a; X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle';
    X.font = `800 ${Math.round(Math.min(36, R.w * .085) * (1 + Math.max(0, .25 - k) * 1.6))}px Manrope,system-ui,sans-serif`; X.fillText(F.win ? (SOLO ? 'Solved!' : 'Got it! Card taken') : (F.by + ' was faster'), R.x + R.w / 2, R.y + R.h / 2); X.restore(); }
  function frame(t) { if (!alive) return; const dt = Math.min(.05, lastT ? (t - lastT) / 1000 : .016); lastT = t; clock += dt / SP;
    if (phase === 'play' && ai && clock >= ai.next) { ai.n++; ai.next = clock + ai.per; prog(); if (ai.n >= 7) take(null); }
    if (SOLO && (phase === 'play' || phase === 'taken')) { const el = clock - t0 + penalty, T = $('#sfT'); if (T) T.textContent = fmtT(el); if (el >= LIMIT && phase === 'play') end(false); }
    seats.forEach(drawSeat); raf = requestAnimationFrame(frame); }
  fitBox(); raf = requestAnimationFrame(frame); ctx.status('Tap Start to play');
  stage._sf = { get card() { return card; }, get phase() { return phase; }, seats, get ai() { return ai; }, speed(x) { SP = x; }, freezeAI(b) { if (ai) ai.per = b ? 1e9 : AIT / 7; if (ai && b) ai.next = 1e12; },
    // for a test: what to do next on seat k to place solution slot j: {tap:[x,y]} to turn, {flip:[x,y]}, or {drag:[[x,y],[x,y]]}
    step(kk = 0) { const s = seats[kk], o = occ(s);
      for (const sl of card.sol) { const Q = qset(...sl); if (Q.every(q => o.has(q))) continue;
        const cand = s.pcs.filter(p => p.t === sl[0] && !p.on); const p = cand[0]; if (!p) return null;
        const want = [sl[0], sl[1], sl[2], 0, 0], have = [p.t, p.k, p.m, 0, 0];
        const [w, h] = dims(p.t, p.k, p.m), cen = W2S(s, p.x + w / 2, p.y + h / 2);
        if (!sameShape(want, have)) { let ok = false; for (let r = 0; r < 4; r++) if (sameShape(want, [p.t, (p.k + r) % 4, p.m, 0, 0])) ok = true;
          if (!ok) { const b = s.el.querySelector('[data-act="flip"]').getBoundingClientRect(); return { flip: [b.left + b.width / 2, b.top + b.height / 2] }; }
          const pl = tpoly(p.t, p.k, p.m), gx = pl.reduce((u, v) => u + v[0], 0) / pl.length, gy = pl.reduce((u, v) => u + v[1], 0) / pl.length, gg = W2S(s, p.x + gx, p.y + gy); return { tap: screen(s, gg[0], gg[1]) }; }
        const [w2, h2] = dims(sl[0], sl[1], sl[2]), tc = W2S(s, sl[3] + w2 / 2, sl[4] + h2 / 2);
        // grab at the piece's own centroid (inside the shape) and move by the same offset
        const poly = tpoly(p.t, p.k, p.m), cx = poly.reduce((u, v) => u + v[0], 0) / poly.length, cy = poly.reduce((u, v) => u + v[1], 0) / poly.length, g = W2S(s, p.x + cx, p.y + cy);
        return { drag: [screen(s, g[0], g[1]), screen(s, g[0] + tc[0] - cen[0], g[1] + tc[1] - cen[1])] }; }
      return null; },
    filled: (kk = 0) => !!card && filled(seats[kk]) };
  return { destroy() { alive = false; cancelAnimationFrame(raf); timers.forEach(clearTimeout); timers.clear(); if (RO) RO.disconnect(); if (NMC) NMC.destroy(); document.removeEventListener('click', ghost, true);
    window.removeEventListener('resize', onResize); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp); } };
}
function rr(X, x, y, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
function fmtT(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
const FLIP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M9 6L3 18h6zM15 6l6 12h-6z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></svg>';
const RESET = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const BULB = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }
