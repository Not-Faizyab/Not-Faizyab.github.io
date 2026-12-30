// Every word on the site. Change something here, run "node tools/build.mjs", and the pages are written again.
// Text may contain HTML. `w` and `h` are the size of a picture in pixels. `small` is the width of a second copy for phones.

const GH = 'https://github.com/Not-Faizyab';

export const person = {
  name: 'Syed Faizyab Mujtaba',
  role: 'Researcher and programmer',
  site: 'https://not-faizyab.github.io/',
  email: 'notfaizyab@gmail.com',
  links: [['GitHub', GH], ['ORCID', 'https://orcid.org/0009-0002-6448-8132']],
  description: 'Syed Faizyab Mujtaba is an independent researcher and programmer who works on unsolved maths problems, writes software, runs a programme for young programmers and makes old manuscripts searchable.',
};

export const lead = {
  big: 'I work on unsolved maths problems, write software, run a programme for young programmers and make old manuscripts searchable.',
  small: 'Everything here is open. You can read the proofs, run the code and download the data.',
};

// The five strands. The order is the order of the threads in the opening picture. `tone` picks the colour, `threads` how many there are.
export const strands = [
  { id: 'maths', tone: 0, threads: 7, name: 'Maths', hint: 'Proofs and records' },
  { id: 'software', tone: 1, threads: 7, name: 'Software', hint: 'A chess engine and a solver' },
  { id: 'teaching', tone: 4, threads: 6, name: 'Teaching', hint: 'The Computing Initiative' },
  { id: 'manuscripts', tone: 2, threads: 7, name: 'Manuscripts', hint: 'Old books you can search' },
  { id: 'security', tone: 3, threads: 7, name: 'Security', hint: 'A letter from NASA' },
];

export const maths = {
  intro: 'Six questions that are easy to ask and hard to answer. Every picture is drawn from the real numbers.',
  papers: [
    ['Exact reset thresholds for a family of two-letter Eulerian automata', `${GH}/eulerian-reset-words/blob/main/paper.pdf`, 'December 2026', 'reset'],
    ['The four-colour weak Schur number for sums of three distinct integers is 369', `${GH}/weak-schur-3-4/blob/main/paper/ws3-4.pdf`, 'December 2026', 'four-colours'],
    ['Two-colour weak Schur numbers for sums of k distinct integers', `${GH}/weak-schur-2-colour/blob/main/paper.pdf`, 'December 2026', 'two-colours'],
    ['Representation-induced state divergence in deterministic CDCL SAT solving', 'https://doi.org/10.5281/zenodo.22847827', 'September 2026', 'names'],
  ],
  papersNote: 'These are preprints. None of them has been peer reviewed yet.',
};

export const software = {
  intro: 'A chess engine, a solver, a search engine, a notes app and more. The code of every project is public.',
  more: [
    ['Aperture', 'https://github.com/YamSln/Aperture/pull/1', 'A solver by another team that came first in every weighted anytime track of the MaxSAT Evaluation 2026. It has since accepted a fix from me.'],
    ['Gavel', 'https://gavell.netlify.app/', 'A research assistant for students who take part in Model United Nations.'],
    ['Rover', `${GH}/Rover`, 'A small rover with a live camera that you can drive from a web browser.'],
    ['Classic UI', `${GH}/vsc-classic-ui`, 'An extension that gives VS Code, the code editor, its old look back.'],
  ],
};

export const teaching = {
  title: 'The Computing Initiative',
  text: 'I founded The Computing Initiative and lead its teaching. It is an online mentorship programme in which young people learn programming and cybersecurity by doing the work themselves. Applications for the first group are open.',
  motto: 'Learn by building. Build with others.',
  steps: ['Apply', 'Join', 'Learn', 'Build', 'Mentorship', 'Project', 'Hackathon'],
  links: [['About the programme', 'work/computing-initiative.html'], ['Visit its website', 'https://thecomputinginitiative.netlify.app/']],
};

export const manuscripts = {
  intro: 'Libraries have photographed many of their oldest books, but nobody can search a photograph. Project Scriptorium turns the pages into text and adds a short English summary to each one.',
  painting: { file: 'rainbow', w: 2400, h: 1232, alt: 'A golden rainbow over green hills with flowering trees, a stream, curling clouds and a flying goose, painted on paper', caption: 'A rainbow from <cite>The Wonders of Creation</cite>, painted in India in the 18th century. The text around it explains how rainbows form.', link: ['Read the page', 'https://project-scriptorium.netlify.app/garrett82g/#scan=111'] },
  shelfNote: 'Five books and 1,600 scans so far. Choose a book to open it.',
  shelf: [
    { file: 'bahar', w: 444, h: 680, size: 0.9, url: 'https://project-scriptorium.netlify.app/elliott254/', name: 'The Garden of Spring', title: '<cite>Bahāristān</cite>', text: 'Persian, copied in 1595 for the emperor Akbar', where: 'Bodleian Library, Oxford', alt: 'A book cover of crimson velvet with silver ornaments' },
    { file: 'wonders', w: 410, h: 680, size: 1, url: 'https://project-scriptorium.netlify.app/garrett82g/', name: 'The Wonders of Creation', title: '<cite>ʿAjāʾib al-makhlūqāt</cite>', text: 'Persian, India, 18th century, with 152 paintings', where: 'Princeton University Library', alt: 'A book cover of orange leather with gold and black ornaments' },
    { file: 'ladder', w: 648, h: 680, size: 0.72, url: 'https://project-scriptorium.netlify.app/yale32496252/', name: 'The Ladder of the Church', title: '<cite>Scala Ecclesiastica</cite>', text: 'Coptic and Arabic, Egypt, 17th century', where: 'Beinecke Library, Yale', alt: 'A worn book cover of dark brown leather with stamped flowers' },
    { file: 'puzzles', w: 609, h: 680, size: 0.8, url: 'https://project-scriptorium.netlify.app/cambridge10295/', name: 'A book of puzzles', title: '<cite>Jagat Kautuka Kalpavallī</cite>', text: 'Sanskrit and English, Pune, 1821', where: 'Cambridge University Library', alt: 'A grey book cover with a painted pink flower and a small red label' },
    { file: 'lucknow', w: 420, h: 680, size: 0.86, url: 'https://project-scriptorium.netlify.app/aminaddinhan1873/', name: 'A book about the world', title: '<cite class="marks">Mat̤laʿ al-ʿajāʾib</cite>', text: 'Urdu, printed in Lucknow in 1873', where: 'Heidelberg University Library', alt: 'A printed title page with flowers and Urdu calligraphy' },
  ],
};

export const security = {
  quote: 'Your reporting has facilitated NASA’s awareness of otherwise unknown vulnerabilities and helped us protect the integrity and availability of NASA information.',
  by: 'Kelvin Taylor, Senior Agency Information Security Officer at NASA, 22 December 2026',
  text: 'I found a weakness in one of NASA’s systems and reported it through their disclosure programme. NASA confirmed it, fixed it and sent me a letter of recognition.',
  picture: { file: 'nasa-letter.webp', w: 1000, h: 1294, alt: 'The letter of recognition from NASA to Faizyab, signed by Kelvin Taylor and dated 22 December 2026' },
  letter: ['Read the letter', `${GH}/Not-Faizyab/blob/main/nasa-letter-of-recognition.pdf`],
  more: [
    ['Breach', `${GH}/Breach`, 'A programming language, written in Rust, for studying a kind of web attack called request smuggling.'],
    ['Doomscan', `${GH}/Doomscan`, 'It shows which parts of a website can be seen from the internet, for testing with the owner’s permission. There is also a <a href="https://github.com/Not-Faizyab/Doomscan-CLI">version for the command line</a>.'],
  ],
};

export const about = {
  text: [
    'I am an independent researcher and programmer. The projects on this site are open, so that other people can check them, use them and build on them.',
    'Nobody should have to take the results on trust, so each one comes with a way to check it: a proof that a computer has verified, a second program, or all of the data.',
  ],
  facts: [
    ['Astronomy', 'Team lead in the January 2027 campaign of the <a href="https://iasc.cosmosearch.org/">International Astronomical Search Collaboration</a>, where teams search for asteroids.'],
    ['Languages', 'C++, Rust, Python, TypeScript and Lean.'],
  ],
};

export const contact = {
  title: 'Write to me',
  text: 'Questions, ideas and corrections are all welcome.',
};

export const credits = [
  ['The threads behind my name are the sorting network from <a href="work/sorting.html">34 things in order</a>. They really do sort.', 'Set in Commissioner by Kostas Bartsokas. This site has no cookies and no tracking.'],
  ['Paintings: Princeton University Library, Islamic Manuscripts, Garrett no. 82G.', 'Book covers: Bodleian Libraries, University of Oxford, MS. Elliott 254 (<a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a>); Princeton University Library; Beinecke Rare Book and Manuscript Library, Yale University, Coptic MS 6; Cambridge University Library, MS Add. 10295 (<a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a>); Heidelberg University Library. I straightened and cropped them.'],
];

// The project pages. `card` is the text on the home page. `kind` is the strand that a page belongs to.
export const work = [
  {
    id: 'sorting', kind: 'maths', title: '34 things in order', art: 'sorting.svg', w: 1400, h: 1000,
    alt: '34 beads of different sizes hang from threads in a mixed order. The threads cross many times, and at the bottom the beads are lined up from small to large.',
    card: 'A sorting network is a fixed plan that puts things in order by comparing two at a time. Mine sorts any 34 things in 15 rounds with 211 comparisons. The best plan with 15 rounds before it needed 213.',
    lead: 'A new record for an old question in computing: what is the shortest plan that puts things in order?',
    caption: 'This is the real plan. The beads go in at the top in any order and come out from small to large.',
    story: [
      ['The question', ['Imagine 34 children who want to line up by height. In every round they form pairs, and two children swap places if they stand the wrong way round. The plan says who stands with whom, and it never changes, however tall the children are. How few rounds and how few comparisons are enough?', 'Such a plan is called a sorting network. Computer chips and graphics cards can use them well, because many comparisons happen at the same moment.']],
      ['What I found', ['In December 2026 I found a plan for 34 things with 15 rounds and 211 comparisons. The best one known with that number of rounds had 213. The new plan is now in the list of the best known sorting networks, which is kept by Bert Dobbelaere.']],
      ['How it was checked', ['A plan that sorts every row of zeros and ones will sort everything. For 34 places there are 17,179,869,184 such rows, and a program tried all of them. Two more programs that work in different ways agree.']],
      ['What is still open', ['Nobody knows whether 211 is the smallest possible number. With 16 rounds instead of 15, 209 comparisons are enough.']],
    ],
    facts: [['Known as', 'Sorting networks'], ['Result', '34 inputs, 15 layers, 211 comparators'], ['Found', '23 December 2026']],
    links: [['Network and programs', `${GH}/sorting-network-records`], ['The list of best networks', 'https://bertdobbelaere.github.io/sorting_networks_extended.html#N34L211D15']],
  },
  {
    id: 'four-colours', kind: 'maths', title: 'Four colours reach 368', art: 'four.svg', w: 1000, h: 1000,
    alt: 'A ring made of 368 thin stripes in red, yellow, green and blue. The two halves of the pattern nearly mirror each other.',
    card: 'Give the numbers 1, 2, 3 and so on one of four colours each. Three different numbers may never add up to a fourth one of the same colour. You can get to 368, and I proved that 369 is impossible.',
    lead: 'With four colours you can get to 368. One more number is impossible, and that took more than nine billion steps to prove.',
    caption: 'The numbers 1 to 368 in four colours, starting with 1 at the top and going round clockwise.',
    story: [
      ['The question', ['Write down the numbers 1, 2, 3 and so on, and give each of them a colour. There is one rule: three different numbers of one colour may never add up to a fourth number of that colour. If 24, 25 and 26 are green, then 75 cannot be green.', 'With two colours you can get to 23. With three you can get to 93. How far can you get with four?']],
      ['The answer', ['You can get to 368, and the ring shows one way to do it. As far as I know, the limits published before only said that the answer lies between 303 and 4,115.']],
      ['How it was checked', ['Anyone can check in a second that this colouring works. The hard part is that 369 has to fail for every possible colouring. My search took 9,301,058,602 steps, and a second program that shares no code with it checked every one of them.', 'Nobody else has repeated the whole computation yet, and the paper has not been peer reviewed.']],
    ],
    facts: [['Known as', 'Weak Schur numbers'], ['Result', 'WS₃(4) = 369'], ['Found', '22 December 2026']],
    links: [['Paper', `${GH}/weak-schur-3-4/blob/main/paper/ws3-4.pdf`], ['Programs and logs', `${GH}/weak-schur-3-4`]],
  },
  {
    id: 'reset', kind: 'maths', title: 'Resetting a machine you cannot see', art: 'reset.svg', w: 1000, h: 1000,
    alt: 'Nine white lines start from nine dots on a circle, wind inwards like a whirlpool, join one after another and end in a single yellow dot in the middle.',
    card: 'You do not know what state a machine is in, and you cannot look. Which buttons bring it to one certain state? I proved how many presses it takes for a whole family of machines, and a computer has checked the proof.',
    lead: 'How many presses does it take to be sure where a machine is, if you can never look at it?',
    caption: 'Nine starting points, 38 presses, one end. Each line follows the machine from one possible starting point.',
    story: [
      ['The question', ['A machine is always in one of several states. It has two buttons, and each button takes it from one state to another in a fixed way. You do not know where it starts and you cannot look. Is there a list of presses after which it is certainly in one particular state? How short can that list be?']],
      ['What I found', ['For one family of such machines I proved exactly how long the shortest list is. A machine with 9 states needs 38 presses. In general, a machine with n states needs (n² − 5)/2 presses, for every odd number n from 5 upwards. Researchers had expected this number, and now there is a proof.']],
      ['How to read the picture', ['The nine dots on the outside are the nine states in which the machine could start. The lines show where each of them leads during the 38 presses. When two lines meet they stay together, because from then on the machine behaves in the same way. In the middle only one line is left.']],
      ['How it was checked', ['The proof covers every size at once. It is written in Lean, a language in which a computer checks each step of a proof. No specialist has reviewed it yet.', 'The family was first found by Martyugin, whose own description is unpublished. That these are the same machines is a personal communication from Marek Szykuła.']],
    ],
    facts: [['Known as', 'Reset thresholds of Eulerian automata'], ['Result', '(n² − 5)/2 for every odd n ≥ 5'], ['Found', 'December 2026']],
    links: [['Paper', `${GH}/eulerian-reset-words/blob/main/paper.pdf`], ['Proof in Lean', `${GH}/eulerian-reset-words/tree/main/lean`]],
  },
  {
    id: 'two-colours', kind: 'maths', title: 'A formula for two colours', art: 'two.svg', w: 1000, h: 1000,
    alt: 'Many thin white rings, one inside another. A yellow wedge at the top becomes narrower from the middle outwards and changes its shape on the way.',
    card: 'The same colouring puzzle, now with two colours and with sums of any length. I found a formula for every length from five upwards, and a computer has checked the proof.',
    lead: 'With two colours, one formula answers the colouring puzzle for sums of every length from five upwards.',
    caption: 'The best colourings for sums of 5 numbers (in the middle) to 30 numbers (at the edge). Each ring starts with 1 at the top.',
    story: [
      ['The question', ['This is the puzzle from <a href="four-colours.html">Four colours reach 368</a> with two changes. There are only two colours, and the sums have more parts. If the sums have five parts, then five different numbers of one colour may never add up to another number of that colour.']],
      ['What I found', ['There is a formula for how far you can get, and it holds for five parts or more, with no upper limit. With 5 parts you can colour the numbers up to 100, with 10 parts up to 675, and with 20 parts up to 4,769.', 'Up to 19 parts the best colourings were already known, although nobody had proved that they are the best for most of those cases. From 20 parts on, a simpler pattern goes further. You can see the pattern change in the picture.']],
      ['How it was checked', ['The proof covers every length at once. It is written in Lean, a language in which a computer checks each step of a proof. It has not been peer reviewed, and I know of no earlier proof.']],
    ],
    facts: [['Known as', 'Two-colour weak Schur numbers'], ['Result', 'An exact formula for every k ≥ 5'], ['Found', 'December 2026']],
    links: [['Paper', `${GH}/weak-schur-2-colour/blob/main/paper.pdf`], ['Proof in Lean', `${GH}/weak-schur-2-colour/blob/main/lean/WeakSchur/Main.lean`], ['Zenodo', 'https://doi.org/10.5281/zenodo.25540318']],
  },
  {
    id: 'triangles', kind: 'maths', title: 'Keeping triangles large', art: 'points.svg', w: 1000, h: 1000,
    alt: '27 white points in a square, joined by 48 narrow triangles in yellow, red, green and white, like a kite made of stained glass.',
    card: 'Place points so that the smallest triangle between any three of them is as large as possible. On 27 December 2026, 14 of the best known arrangements were mine.',
    lead: 'Put some points into a square and look at the smallest triangle between any three of them. How large can you make it?',
    caption: '27 points in a square. The coloured triangles are the smallest ones. There are 48 of them, all of the same size.',
    story: [
      ['The question', ['Hans Heilbronn asked this question more than 70 years ago. For a few points the best answer is known. For more points people keep searching for better arrangements, and a public table keeps the best ones.']],
      ['What I found', ['On 27 December 2026, 14 of the best known arrangements were mine. They have between 25 and 100 points and lie in squares, circles, triangles and other shapes. Three days earlier it was more than 30, so these records do not last long.', 'Two of the 14 started from layouts by Nathan Sudermann-Merx.']],
      ['How it was checked', ['The table checks every entry with exact arithmetic before it accepts it. The best known arrangement may still not be the best possible one, and none of these has been proved to be the best.']],
    ],
    facts: [['Known as', 'Heilbronn’s triangle problem'], ['Result', '14 of the best known point sets'], ['Counted', '27 December 2026']],
    links: [['The record tables', 'https://math.tejstead.com/heilbronn/leaderboard/']],
  },
  {
    id: 'names', kind: 'maths', title: 'Same puzzle, new names', art: 'names.svg', w: 1000, h: 1000,
    alt: '101 dark lines spread out from a centre like a fan, from very short to very long. One of them is red.',
    card: 'If you swap two names in a logic puzzle, it is still the same puzzle. For a computer the work can change completely. One swap cut its search from 49,726 decisions to 2,845.',
    lead: 'Swapping two names in a puzzle should change nothing. For a computer it can change almost everything.',
    caption: 'One puzzle, solved 101 times. Each line is as long as the search. The red one is the puzzle with its original names.',
    story: [
      ['The question', ['Many hard problems, from timetables to computer chips, can be turned into one long logic puzzle with thousands of unknowns. A program called a SAT solver then looks for a solution. The unknowns only have numbers as names. If you swap two of the names, the puzzle stays the same. Does the work stay the same too?']],
      ['What I found', ['It does not. I took five puzzles, swapped two names in each of them in 100 different ways, and solved all of them with MiniSat, a well-known solver. One puzzle took 49,726 decisions to begin with. After one swap it took 2,845, and after another it took 62,320.', 'In one case I traced the difference back to a tie. The solver had two equally good choices, and the names decided which one it tried first.']],
      ['How it was checked', ['The paper received feedback from Armin Biere and Alexander Nadel, who both build solvers of this kind. Everyone can repeat the runs with the published code. For one of the five puzzles, 3bitadd_31, a solver built from that code gives other numbers than the paper.']],
    ],
    facts: [['Known as', 'SAT solving, CDCL'], ['Result', 'Up to 21.9 times more work for the same formula'], ['Published', 'September 2026']],
    links: [['Paper', 'https://doi.org/10.5281/zenodo.22847827'], ['Data and code', `${GH}/CDCL-Trajectory-Sensitivity`]],
  },
  {
    id: 'arbor', kind: 'software', title: 'Arbor, a&nbsp;chess&nbsp;engine', art: 'chess.svg', w: 1000, h: 1000,
    alt: 'A chess board. Black has a king, a queen, two rooks, three bishops and five pawns. White has a king and four pawns.',
    card: 'Arbor is built from scratch: the search, the neural network and the program that trains it. It plays on Lichess, where its bullet rating was 3019 on 27 December 2026.',
    lead: 'A chess engine built from scratch, with its own search, its own neural network and its own trainer.',
    caption: 'A position by Roger Penrose, with White to move. White is far behind and still cannot lose. Arbor can prove it.',
    story: [
      ['What it is', ['A chess engine is a program that plays chess. Arbor has three parts, all of them its own: a search that looks ahead, a neural network that judges positions, and a trainer that teaches the network. None of the code comes from another engine. The network learned from public games of the Leela Chess Zero project.']],
      ['How strong it is', ['Arbor plays as a bot on Lichess. On 27 December 2026 its bullet rating there was 3019, after 30 games.', 'Against Stockfish at full strength and with equal time it scored 24% in 100 games, with 13 wins, 22 draws and 65 losses. The aim is to beat it.']],
      ['The position on the board', ['Roger Penrose designed this position to show something that people see quickly and computers do not. Black is ahead by a queen, two rooks, three bishops and a pawn, but the queen and both rooks are locked in. White only has to keep moving the king.', 'Stockfish 19 thought that White was losing badly, even after it had looked at 26 million positions. Arbor finds a proof that White can hold: a set of 10,401 positions that White never has to leave.']],
    ],
    facts: [['Written in', 'C++20'], ['Plays on', 'Lichess, and in any chess program that takes engines'], ['Licence', 'GPL-3.0']],
    links: [['Watch it on Lichess', 'https://lichess.org/@/ArborEngine'], ['Source code', `${GH}/Arbor`]],
  },
  {
    id: 'glassmax', kind: 'software', title: 'GlassMax, a&nbsp;solver', art: 'glass.svg', w: 1400, h: 1000,
    alt: 'A stained-glass window with a yellow sun, red rays, a blue sky and green hills, made of 620 panes. Some panes have a white dot.',
    card: 'Some problems have too many wishes to grant them all, such as a timetable that should suit everybody. GlassMax looks for the best compromise. On the problems of the MaxSAT Evaluation 2026, the yearly contest for such solvers, it would have placed 3rd of 19.',
    lead: 'A solver for problems in which not every wish can be granted. It looks for the best compromise.',
    caption: 'GlassMax coloured this window. Panes that touch must differ in colour, and each pane wished for a shade. It granted 417 of the 620 wishes and proved that nobody can grant more. White dots mark the rest.',
    story: [
      ['What it is', ['Think of a school timetable. Some rules can never be broken, because a teacher cannot be in two rooms at once. Everything else is a wish, and some wishes matter more than others. GlassMax takes the rules and the wishes, keeps all the rules, and grants as many wishes as it can. Problems of this kind appear in planning, in the design of computer chips and in many other places.']],
      ['How it works', ['GlassMax is written in C++ and works inside CaDiCaL, a well-known open solver for logic puzzles. It combines two ways of searching. One of them improves a good answer step by step. The other one proves that nothing better exists. If the time runs out before the proof is found, you still get the best answer so far.']],
      ['How good it is', ['The MaxSAT Evaluation is the yearly contest for solvers of this kind. I tested GlassMax on all 386 problems from its 60-second tracks of 2026. Going by the <a href="https://maxsat-evaluations.github.io/2026/rankings.html">official results</a>, it would have placed 3rd of 19 in both the weighted and the unweighted track. In the weighted track, only two versions of Aperture, the winner, did better.', 'Aperture came first in every weighted anytime track of that contest. Since then it has accepted <a href="https://github.com/YamSln/Aperture/pull/1">a fix from me</a>.']],
    ],
    facts: [['Known as', 'MaxSAT solving'], ['Written in', 'C++20'], ['Result', 'Would have placed 3rd of 19 at the MaxSAT Evaluation 2026']],
    links: [['Source code', `${GH}/GlassMax`], ['Zenodo', 'https://doi.org/10.5281/zenodo.25556201']],
  },
  {
    id: 'leanprior', kind: 'software', title: 'leanprior', thumb: { file: 'leanprior-card.webp', w: 1240, h: 881 }, art: 'leanprior.webp', w: 1600, h: 1000,
    alt: 'A search page with the question: Has this theorem been formalised in Lean? A search for the four colour theorem shows 55 matches.',
    card: 'A search engine for proofs. It tells mathematicians whether a computer has already checked a theorem, in more than 5,000 public projects.',
    lead: 'A search engine that tells you whether somebody has already proved a theorem in Lean.',
    caption: 'A search for the four colour theorem.',
    story: [
      ['What it is', ['Mathematicians have begun to write proofs in a language called Lean, so that a computer can check every step. These proofs are spread over thousands of public projects, and it is easy to spend a weekend on something that already exists. leanprior searches more than 5,000 of those projects at once.']],
      ['How it started', ['One theorem was on a list of things that were still missing. It turned out that another project had already proved it, and the web searches that I tried first had not found it.']],
      ['Good to know', ['It forgives spelling mistakes, needs no account and tracks nobody. AI assistants can use it as well, so that they look for existing work before they start a proof.']],
    ],
    facts: [['Written in', 'Python and JavaScript'], ['Searches', 'More than 5,000 public Lean projects'], ['Costs', 'Nothing']],
    links: [['Try it', 'https://not-faizyab.github.io/leanprior/?q=four%20colour%20theorem'], ['Source code', `${GH}/leanprior`]],
  },
  {
    id: 'basalt', kind: 'software', title: 'Basalt', thumb: { file: 'basalt-card.webp', w: 1240, h: 940 }, art: 'basalt-map.webp', w: 1600, h: 1213,
    alt: 'The Basalt app with a map in which dots for notes about the night sky are joined by lines.',
    card: 'A notes app for the web and for Windows. Your notes link to each other, and a map shows how they all connect.',
    lead: 'A notes app in which every note can link to every other one.',
    caption: 'The map shows how a set of notes about the night sky is connected.',
    story: [
      ['What it is', ['In Basalt you write notes and link them to each other, like the pages of a small website. Each note shows which others point to it, and a map shows how they all connect. There is also an endless canvas on which you can arrange notes and ideas.', 'It is inspired by Obsidian, a well-known notes app.']],
      ['Your notes stay yours', ['The Windows version works on an ordinary folder of text files on your own computer. It needs no account and no internet connection, and you can still open your notes in any other program.']],
    ],
    more: { file: 'basalt.webp', w: 1600, h: 1000, alt: 'A note about Saturn in the Basalt app, with links and a list of other notes that mention it', caption: 'A note, with the others that mention it on the right.' },
    facts: [['Written in', 'TypeScript and JavaScript'], ['Runs on', 'Windows and the web']],
    links: [['Windows version', `${GH}/Basalt-Desktop`], ['Web version', `${GH}/Basalt-Web`]],
  },
  {
    id: 'computing-initiative', kind: 'teaching', title: 'The Computing Initiative', art: 'initiative.webp', w: 1600, h: 1000,
    alt: 'The website of The Computing Initiative with the words: Learn by building. Build with others.',
    lead: 'An online mentorship programme in which young people learn programming and cybersecurity by building things.',
    caption: 'The website of the programme. Its motto is <span lang="la">Homo et Machina</span>, human and machine.',
    story: [
      ['What it is', ['I founded The Computing Initiative in September 2026. It starts from a simple idea: people learn computing best when they make something. Nobody is handed a list of videos and left alone. Participants work on practical challenges, a mentor looks at their progress and answers their questions, and they learn from each other.']],
      ['How it works', ['Everybody takes the same path. After applying and joining, participants learn the basics and build things in exercises, with a mentor beside them. Then each of them turns an idea into a project. At the end there is a hackathon, in which teams compete to build something together.']],
      ['Who it is for', ['It is for people who are curious about computing and ready to do the work. Experience is welcome, but nobody needs an impressive portfolio to apply. Showing up and building matters more.']],
    ],
    facts: [['My role', 'Founder and lead instructor'], ['Since', 'September 2026'], ['Where', 'Online'], ['Subjects', 'Programming and cybersecurity'], ['Applications', 'Open for the first group (29 December 2026)']],
    links: [['Apply or read more', 'https://thecomputinginitiative.netlify.app/']],
  },
  {
    id: 'scriptorium', kind: 'manuscripts', title: 'Project Scriptorium', art: 'lion.webp', small: 760, w: 1000, h: 1126,
    alt: 'A pale lion strides to the right in front of a golden sun with long rays, on a deep blue sky with curling clouds',
    lead: 'Five old books that anyone can now search, from a Persian classic copied for an emperor to a book of puzzles from 1821.',
    caption: 'The sun in the sign of the lion, from <cite>The Wonders of Creation</cite>. Princeton University Library, Garrett no. 82G.',
    story: [
      ['What it is', ['Libraries in Oxford, Cambridge, Yale, Princeton and Heidelberg have photographed these books and put the pictures online. The project covers 1,600 of those scans and turns the writing into text, in Persian, Urdu, Arabic, Coptic, Sanskrit and English. You see each page next to its text, with a version in Latin letters and a short summary in English.', 'You can search all of it. The text is free for everyone to use, and the five data sets are on Harvard Dataverse.']],
      ['What it is not', ['The transcriptions are first drafts that were made with AI. They are good for finding things, and they do not replace the original pages.']],
      ['Can AI read old handwriting?', ['An AI may recite the famous version of a poem from memory instead of reading what the scribe wrote. The Scribe Test measures this with 122 lines from Persian, Arabic, Ottoman Turkish and Urdu manuscripts. Where a scribe had changed a famous line, the two strongest models kept the scribe’s own word 62 times out of 62.', 'Both of those are Claude models. Results from other large models are what the test needs most.']],
    ],
    gallery: [
      { file: 'bird.webp', small: 760, w: 1200, h: 1029, alt: 'A man in an orange robe holds on to the legs of a huge bird, which lifts him over a landscape with flowering trees', caption: 'A traveller is carried away by a giant bird.', url: 'https://project-scriptorium.netlify.app/garrett82g/#scan=133' },
      { file: 'dragon.webp', small: 760, w: 1400, h: 634, alt: 'A long, spotted, dragon-like animal with a flame in front of its mouth stands on blue rocks beside a tree with a nest', caption: 'One of the strange animals from the end of the book.', url: 'https://project-scriptorium.netlify.app/garrett82g/#scan=479' },
      { file: 'reader.webp', w: 1600, h: 1000, alt: 'The Scriptorium website with a manuscript page on the left and its description, summary and text on the right', caption: 'How a page looks on the website.', url: 'https://project-scriptorium.netlify.app/garrett82g/#scan=111' },
    ],
    verse: { fa: ['گذری کن برین بهارستان', 'تا ببینی درو گلستانها'], en: 'Take a walk through this garden of spring, and see the rose gardens in it.', by: 'Jāmī, <cite>Bahāristān</cite>, in the copy made for the emperor Akbar in 1595. <a href="https://project-scriptorium.netlify.app/elliott254/#scan=23">See the page</a>.' },
    facts: [['Books', '5, from five libraries'], ['Scans', '1,600'], ['Text', 'Free for any use (CC0)']],
    links: [['Open the archive', 'https://project-scriptorium.netlify.app/'], ['The Scribe Test', 'https://project-scriptorium.netlify.app/scribe-test/'], ['Harvard Dataverse', 'https://dataverse.harvard.edu/dataverse/project-scriptorium'], ['Source code', `${GH}/scriptorium`]],
  },
];
