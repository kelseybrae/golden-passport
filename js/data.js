// Golden Passport: places, story, prizes and trivia.
// Trivia format: q = question, a = [correct, wrong, wrong, wrong], f = fun fact shown after answering.
// lang: true marks a German language challenge (Kelsey can help).

const KELSEY_PHONE = ''; // optional: put Kelsey's number here (e.g. '+15551234567') to prefill texts

const PLAYER = 'Jordan';

const COUNTRIES = [
  {
    id: 'germany', name: 'Germany', sub: 'Berlin', a: '#f2b632', b: '#d6453d',
    prize: { name: 'Pretzel', icon: 'pretzel', desc: 'A warm, salty Brezel from a Berlin bakery.' },
    intro: [
      ['jordan', 'Guten Tag, Germany! First stop on the road to the Golden Passport.'],
      ['kelsey', 'JORDAN?! No way! Fancy running into YOU at the Brandenburg Gate!'],
      ['jordan', 'Kelsey?! What are you doing here?'],
      ['kelsey', 'Being your travel buddy, obviously. And ich spreche Deutsch, so if a language challenge stumps you, just ask me!'],
    ],
    stamp: ['kelsey', 'Ein Stempel! That means "a stamp". Here, a pretzel for the road. Gute Reise!'],
    quiz: [
      { q: 'In which city does the Brandenburg Gate stand?', a: ['Berlin', 'Munich', 'Hamburg', 'Frankfurt'], f: 'It was finished in 1791 and became a symbol of German reunification.' },
      { q: 'In what year did the Berlin Wall fall?', a: ['1989', '1985', '1991', '1979'], f: 'The border opened on the night of 9 November 1989.' },
      { q: 'Which fairytale castle in Bavaria inspired Sleeping Beauty Castle at Disneyland?', a: ['Neuschwanstein', 'Heidelberg Castle', 'Hohenzollern', 'Sanssouci'], f: 'King Ludwig II started building it in 1869 and never saw it finished.' },
      { q: 'Which river flows past Cologne Cathedral?', a: ['Rhine', 'Danube', 'Elbe', 'Spree'], f: 'The Rhine runs about 1,230 km from the Swiss Alps to the North Sea.' },
      { q: 'Which composer was born in Bonn in 1770?', a: ['Ludwig van Beethoven', 'Johann Sebastian Bach', 'Wolfgang Amadeus Mozart', 'Johannes Brahms'], f: 'Beethoven kept composing even after he lost his hearing.' },
      { q: 'Which German company invented the gummy bear in 1922?', a: ['Haribo', 'Milka', 'Ritter Sport', 'Kinder'], f: 'Haribo = HAns RIegel BOnn, the founder\'s name and home town.' },
      { q: 'What are Germany\'s famous highways called?', a: ['Autobahn', 'Strassenweg', 'Schnellbahn', 'Fernstrasse'], f: 'Some stretches of the Autobahn have no general speed limit.' },
      { lang: true, q: 'Language challenge! What does "Danke schön" mean?', a: ['Thank you very much', 'Good morning', 'See you soon', 'Excuse me'], f: '"Bitte schön" is the polite reply: you\'re welcome.' },
      { lang: true, q: 'Language challenge! How do you say "good morning" in German?', a: ['Guten Morgen', 'Gute Nacht', 'Guten Abend', 'Auf Wiedersehen'], f: 'Gute Nacht is good night, Auf Wiedersehen is goodbye.' },
      { lang: true, q: 'Language challenge! What does "Wo ist der Bahnhof?" mean?', a: ['Where is the train station?', 'Where is the bakery?', 'What time is it?', 'How much is this?'], f: 'Bahn = railway, Hof = yard. Hauptbahnhof is the main station.' },
      { lang: true, q: 'Language challenge! "Entschuldigung" is how you say...', a: ['Excuse me / sorry', 'Cheers', 'Delicious', 'Hello'], f: 'It\'s a mouthful: ent-SHOOL-di-gung.' },
    ],
  },
  {
    id: 'london', name: 'London', sub: 'England', a: '#d93a3a', b: '#2f4fa8', magic: true,
    prize: { name: 'Double-decker bus', icon: 'bus', desc: 'A tiny red London bus. Ding ding!' },
    intro: [
      ['kelsey', 'Next stop, London! Keep your eyes open. I hear there\'s magic hiding around here.'],
      ['jordan', 'Platform 9¾ is calling. Wand at the ready!'],
      ['owl', 'Hoo! An owl drops a letter: "In London, your hints are Spells. Use them wisely."'],
      ['kelsey', 'Mischief, magic and puzzles. Best. Trip. Ever.'],
    ],
    stamp: ['kelsey', 'That stamp is practically sparkling. Here\'s a little red bus to remember London by!'],
    quiz: [
      { q: '"Big Ben" is actually the name of...', a: ['The great bell inside the tower', 'The clock tower', 'The clock\'s minute hand', 'The architect'], f: 'The tower itself was renamed Elizabeth Tower in 2012.' },
      { q: 'Which London station has a Platform 9¾ photo spot with a trolley half-way through the wall?', a: ['King\'s Cross', 'Paddington', 'Waterloo', 'Victoria'], f: 'Fans queue to "run" through the wall with a scarf flying.' },
      { q: 'Leadenhall Market was a filming location for which film series?', a: ['Harry Potter', 'James Bond', 'Paddington', 'Sherlock Holmes'], f: 'It stood in for the street leading to the Leaky Cauldron.' },
      { q: 'Which river runs through London?', a: ['Thames', 'Severn', 'Avon', 'Mersey'], f: 'More than 30 bridges cross the Thames in London.' },
      { q: 'Which birds are kept at the Tower of London, by legend to protect the kingdom?', a: ['Ravens', 'Owls', 'Swans', 'Pigeons'], f: 'Legend says if the ravens leave, the kingdom will fall. At least six are always kept.' },
      { q: 'The prime meridian (0° longitude) runs through which part of London?', a: ['Greenwich', 'Camden', 'Westminster', 'Kensington'], f: 'You can stand with one foot in each hemisphere at the Royal Observatory.' },
      { q: 'The London Underground was the world\'s first underground railway. When did it open?', a: ['1863', '1903', '1825', '1921'], f: 'The first line ran steam trains between Paddington and Farringdon.' },
      { q: 'Which playwright\'s Globe Theatre was rebuilt beside the Thames?', a: ['William Shakespeare', 'Charles Dickens', 'Oscar Wilde', 'Jane Austen'], f: 'The reconstructed Globe opened in 1997, close to the original site.' },
    ],
  },
  {
    id: 'amsterdam', name: 'Amsterdam', sub: 'The Netherlands', a: '#f28c28', b: '#e5487a',
    prize: { name: 'Tulips', icon: 'tulips', desc: 'A bright bunch of tulips, picked with Gran Gran.' },
    intro: [
      ['gran', 'Jordan, dear! There you are. Come see the flowers with me!'],
      ['jordan', 'Gran Gran! These tulips come in every color of the rainbow.'],
      ['gran', 'Just like your puzzles. Go on, I\'ll be right here by the canal.'],
    ],
    stamp: ['gran', 'I\'m so proud of you, sweetheart. Take some tulips for your suitcase!'],
    quiz: [
      { q: 'Amsterdam\'s name comes from a dam built on which river?', a: ['Amstel', 'Rhine', 'Maas', 'IJssel'], f: 'The dam was at what is now Dam Square, home to the Royal Palace.' },
      { q: 'The Royal Palace on Dam Square stands on roughly how many wooden piles?', a: ['13,659', '1,365', '365', '136,590'], f: 'Much of Amsterdam is built on wooden piles driven into soft ground. Engineering!' },
      { q: 'Rembrandt\'s "The Night Watch" hangs in which museum?', a: ['Rijksmuseum', 'Van Gogh Museum', 'The Louvre', 'Stedelijk Museum'], f: 'The painting is about 3.6 m by 4.4 m.' },
      { q: 'Where did tulips grow wild before they became a Dutch icon?', a: ['Central Asia', 'South America', 'Australia', 'Scandinavia'], f: 'They reached the Netherlands via the Ottoman Empire in the 1500s.' },
      { q: 'In the 1630s a craze made single tulip bulbs cost as much as a house. What is it called?', a: ['Tulip mania', 'The Golden Bloom', 'Bulb fever', 'The Flower Crash'], f: 'It\'s often called one of the first recorded speculative bubbles.' },
      { q: 'Amsterdam\'s 17th-century canal ring is protected as what?', a: ['A UNESCO World Heritage Site', 'A national park', 'A royal garden', 'A wildlife reserve'], f: 'The canal ring was added to the UNESCO list in 2010.' },
      { q: 'What is the most popular way for locals to get around Amsterdam?', a: ['Bicycle', 'Scooter', 'Car', 'Horse and cart'], f: 'There are more bikes than people in Amsterdam.' },
      { q: 'Which artist has a whole museum in Amsterdam with "Sunflowers" in its collection?', a: ['Vincent van Gogh', 'Claude Monet', 'Pablo Picasso', 'Johannes Vermeer'], f: 'Van Gogh painted a whole series of sunflower paintings.' },
    ],
  },
  {
    id: 'poland', name: 'Poland', sub: 'Kraków', a: '#e8384f', b: '#f2e9dc',
    prize: { name: 'Pierogi', icon: 'pierogi', desc: 'Pierogi, the Polish dumplings you can never stop at just one of.' },
    intro: [
      ['jordan', 'Dzień dobry, Kraków! That\'s "good day". The Main Square is huge.'],
      ['jordan', 'Every hour a trumpeter plays from St. Mary\'s tower. Time to solve some puzzles before the next call.'],
    ],
    stamp: ['jordan', 'Stamp collected, and pierogi for the suitcase. Smacznego!'],
    quiz: [
      { q: 'Which scientist, born in Warsaw, was the first person to win Nobel Prizes in two different sciences?', a: ['Marie Curie', 'Nicolaus Copernicus', 'Ada Lovelace', 'Lise Meitner'], f: 'Physics in 1903 and chemistry in 1911.' },
      { q: 'Which astronomer from Toruń put the Sun, not the Earth, at the centre of the universe?', a: ['Nicolaus Copernicus', 'Galileo Galilei', 'Johannes Kepler', 'Tycho Brahe'], f: 'His book "On the Revolutions of the Heavenly Spheres" came out in 1543.' },
      { q: 'Near Kraków you can visit chapels carved entirely out of...', a: ['Salt', 'Ice', 'Amber', 'Marble'], f: 'Wieliczka Salt Mine even has salt chandeliers.' },
      { q: 'What lives under Wawel Hill in Kraków\'s most famous legend?', a: ['A dragon', 'A giant', 'A mermaid', 'A wolf'], f: 'A metal dragon statue near the cave actually breathes fire.' },
      { q: 'What is the capital of Poland?', a: ['Warsaw', 'Kraków', 'Gdańsk', 'Wrocław'], f: 'Kraków was the royal capital until around 1596.' },
      { q: 'What is Poland\'s longest river?', a: ['Vistula', 'Oder', 'Danube', 'Warta'], f: 'The Vistula flows through both Kraków and Warsaw.' },
      { q: 'Which composer, famous for piano music, was born near Warsaw?', a: ['Frédéric Chopin', 'Franz Liszt', 'Antonín Dvořák', 'Edvard Grieg'], f: 'His heart is kept in a church in Warsaw.' },
      { q: 'Malbork Castle in Poland holds which record?', a: ['Largest castle in the world by land area', 'Oldest castle in Europe', 'Tallest castle tower', 'Castle with the most rooms'], f: 'The Teutonic Knights built it starting in the 1200s.' },
    ],
  },
  {
    id: 'italy', name: 'Italy', sub: 'Rome', a: '#3aa856', b: '#d6453d',
    prize: { name: 'Pasta', icon: 'pasta', desc: 'A plate of spaghetti al pomodoro. Buon appetito!' },
    intro: [
      ['jordan', 'Ciao, Roma! The Colosseum is even bigger in person.'],
      ['jordan', 'Two thousand years of engineering. I\'d better bring my A-game.'],
    ],
    stamp: ['jordan', 'Perfetto! A stamp, and pasta to pack. Grazie, Italia!'],
    quiz: [
      { q: 'About how many spectators could the Colosseum hold?', a: ['50,000', '5,000', '150,000', '500,000'], f: 'It even had a huge awning, the velarium, to shade the crowd.' },
      { q: 'Which volcano buried Pompeii in 79 AD?', a: ['Vesuvius', 'Etna', 'Stromboli', 'Vulcano'], f: 'Vesuvius is still active and overlooks the city of Naples.' },
      { q: 'Venice is built on a lagoon across roughly how many small islands?', a: ['118', '12', '1,000', '3'], f: 'More than 400 bridges link them together.' },
      { q: 'Pizza Margherita was named after a queen and comes from which city?', a: ['Naples', 'Milan', 'Venice', 'Florence'], f: 'Red tomato, white mozzarella, green basil: the colors of the Italian flag.' },
      { q: 'Which is the smallest country in the world, found inside Rome?', a: ['Vatican City', 'San Marino', 'Monaco', 'Liechtenstein'], f: 'It covers about 0.44 square kilometres, smaller than many city parks.' },
      { q: 'Galileo Galilei was born in the same city as a famous leaning tower. Which city?', a: ['Pisa', 'Bologna', 'Siena', 'Turin'], f: 'The story says he dropped balls from the tower to study gravity.' },
      { q: 'Who painted "The Last Supper" on a wall in Milan?', a: ['Leonardo da Vinci', 'Michelangelo', 'Raphael', 'Caravaggio'], f: 'He used an experimental technique that started flaking within his lifetime.' },
      { q: 'What do people traditionally toss into the Trevi Fountain?', a: ['A coin', 'A flower', 'A key', 'A ribbon'], f: 'Legend says a coin tossed over your shoulder means you\'ll return to Rome.' },
    ],
  },
  {
    id: 'greece', name: 'Greece', sub: 'Athens', a: '#2f7fd6', b: '#ffffff',
    prize: { name: 'Olives', icon: 'olives', desc: 'A sprig of Greek olives, sun-ripened and shiny.' },
    intro: [
      ['jordan', 'Yassou, Athens! The Parthenon on one side, the blue Aegean on the other.'],
      ['jordan', 'Pythagoras, Euclid, Archimedes... this is basically my homeland.'],
    ],
    stamp: ['jordan', 'Eureka! Stamp earned, and olives for the suitcase.'],
    quiz: [
      { q: 'The Parthenon in Athens was built to honour which goddess?', a: ['Athena', 'Aphrodite', 'Hera', 'Artemis'], f: 'It was completed in 438 BC on the Acropolis.' },
      { q: 'Where were the first modern Olympic Games held in 1896?', a: ['Athens', 'Olympia', 'Paris', 'London'], f: 'Only 14 nations took part.' },
      { q: 'Who supposedly shouted "Eureka!" after a discovery in the bath?', a: ['Archimedes', 'Pythagoras', 'Euclid', 'Aristotle'], f: 'He realised that a submerged body displaces its own volume of water.' },
      { q: 'Which Greek mathematician wrote "Elements", a geometry textbook used for 2,000 years?', a: ['Euclid', 'Plato', 'Thales', 'Hypatia'], f: 'It\'s one of the most reprinted books in history.' },
      { q: 'What is the highest mountain in Greece, mythical home of the gods?', a: ['Mount Olympus', 'Mount Parnassus', 'Mount Athos', 'Mount Ida'], f: 'Mytikas, its highest peak, is 2,918 m tall.' },
      { q: 'Greece has about 6,000 islands. Roughly how many are inhabited?', a: ['About 227', 'About 20', 'About 2,000', 'About 900'], f: 'Crete is the biggest.' },
      { q: 'Santorini\'s dramatic cliffs are the rim of a...', a: ['Volcanic caldera', 'Meteor crater', 'Coral atoll', 'Glacier valley'], f: 'A huge eruption around 1600 BC shaped the island.' },
      { q: 'The Antikythera mechanism, found in a Greek shipwreck, is often called the first...', a: ['Analog computer', 'Steam engine', 'Telescope', 'Printing press'], f: 'Its bronze gears predicted eclipses and planetary positions.' },
    ],
  },
  {
    id: 'iceland', name: 'Iceland', sub: 'Reykjavík', a: '#4fe0b0', b: '#8a6cf0',
    prize: { name: 'Wool sweater', icon: 'sweater', desc: 'A cozy lopapeysa, the classic Icelandic wool sweater.' },
    intro: [
      ['jordan', 'Halló, Iceland! The sky is literally dancing.'],
      ['jordan', 'Fire, ice and northern lights. Let\'s go.'],
    ],
    stamp: ['jordan', 'Stamp collected, and the coziest sweater ever. Takk fyrir!'],
    quiz: [
      { q: 'What is the capital of Iceland?', a: ['Reykjavík', 'Akureyri', 'Oslo', 'Nuuk'], f: 'It\'s the world\'s northernmost capital of a sovereign state.' },
      { q: 'Iceland sits on top of which tectonic feature?', a: ['The Mid-Atlantic Ridge', 'The Ring of Fire', 'The San Andreas Fault', 'The Great Rift Valley'], f: 'At Þingvellir you can walk between the North American and Eurasian plates.' },
      { q: 'Iceland\'s parliament, the Althing, was founded around what year?', a: ['930', '1550', '1814', '1944'], f: 'It\'s one of the oldest parliaments in the world.' },
      { q: 'The English word "geyser" comes from a hot spring in Iceland called...', a: ['Geysir', 'Strokkur', 'Hekla', 'Gullfoss'], f: 'Geysir comes from the Icelandic verb geysa, to gush.' },
      { q: 'What is Iceland\'s largest glacier?', a: ['Vatnajökull', 'Langjökull', 'Eyjafjallajökull', 'Mýrdalsjökull'], f: 'It covers roughly 8% of the country.' },
      { q: 'What causes the northern lights?', a: ['Charged particles from the Sun hitting the atmosphere', 'Moonlight reflecting off ice', 'Volcanic gases glowing', 'City lights bouncing off clouds'], f: 'Green comes from oxygen. Purples and blues come from nitrogen.' },
      { q: 'Most homes in Reykjavík are heated by...', a: ['Geothermal water', 'Coal', 'Nuclear power', 'Wood fires'], f: 'About 90% of Icelandic homes use geothermal heat.' },
      { q: 'Which famous spa near Reykjavík is filled with milky-blue geothermal water?', a: ['The Blue Lagoon', 'The Silver Spring', 'The Arctic Pool', 'The Crystal Bath'], f: 'The blue color comes from silica in the water.' },
    ],
  },
  {
    id: 'israel', name: 'Israel', sub: 'Jerusalem', a: '#e9c46a', b: '#3d7ad6',
    prize: { name: 'Olive-wood cross', icon: 'cross', desc: 'A hand-carved olive-wood cross from Jerusalem.' },
    intro: [
      ['jordan', 'Shalom, Jerusalem! These golden stone walls glow in the sunshine.'],
      ['jordan', 'Thousands of years of history around every corner. Puzzles, here I come.'],
    ],
    stamp: ['jordan', 'A stamp, and a carved olive-wood cross to keep close. Toda raba!'],
    quiz: [
      { q: 'The Dead Sea shore is the lowest point on land. About how far below sea level?', a: ['430 m', '43 m', '1,300 m', '130 m'], f: 'And it keeps dropping by about a metre a year.' },
      { q: 'Jerusalem\'s Old City walls were rebuilt in the 1500s by which ruler?', a: ['Suleiman the Magnificent', 'King Herod', 'Alexander the Great', 'Napoleon'], f: 'The walls are about 4 km long with eight gates.' },
      { q: 'What is the Sea of Galilee also known as?', a: ['Lake Kinneret', 'The Red Sea', 'The Salt Sea', 'Lake Jordan'], f: 'It\'s actually a freshwater lake, more than 200 m below sea level.' },
      { q: 'Which direction is Hebrew written in?', a: ['Right to left', 'Left to right', 'Top to bottom', 'Alternating each line'], f: 'Numbers, though, are still written left to right.' },
      { q: 'Tel Aviv\'s "White City" is famous for thousands of buildings in which style?', a: ['Bauhaus', 'Gothic', 'Baroque', 'Art Nouveau'], f: 'It became a UNESCO World Heritage Site in 2003.' },
      { q: 'Which desert covers more than half of Israel\'s land?', a: ['Negev', 'Sahara', 'Gobi', 'Mojave'], f: 'The Ramon Crater in the Negev is about 40 km long.' },
      { q: 'What is the currency of Israel?', a: ['Shekel', 'Dinar', 'Lira', 'Drachma'], f: 'The shekel was also a unit of weight in ancient times.' },
      { q: 'Which ancient desert fortress overlooks the Dead Sea?', a: ['Masada', 'Petra', 'Jericho', 'Megiddo'], f: 'Many visitors hike up before dawn to watch the sunrise.' },
    ],
  },
  {
    id: 'jordan', name: 'Jordan', sub: 'The Dead Sea', a: '#e07a5f', b: '#3fb8c9',
    prize: { name: 'Petra postcard', icon: 'postcard', desc: 'A postcard of the Treasury at Petra, the rose-red city.' },
    intro: [
      ['jordan', 'Jordan in Jordan! Finally, a country named after me.'],
      ['dad', 'Come on in, the water\'s fine! You can\'t sink even if you try.'],
      ['jordan', 'Dad! We\'re floating like corks. Okay, puzzles from the Dead Sea it is.'],
    ],
    stamp: ['dad', 'Way to go, kiddo! Here, a postcard from Petra for your suitcase.'],
    quiz: [
      { q: 'Why is it so easy to float in the Dead Sea?', a: ['The water is extremely salty and dense', 'Underwater springs push you up', 'The water is very warm', 'The sea is very shallow'], f: 'It\'s roughly ten times saltier than the ocean.' },
      { q: 'The rose-red city of Petra was carved by which ancient people?', a: ['Nabataeans', 'Romans', 'Vikings', 'Phoenicians'], f: 'Petra was their capital and a hub on the incense trade routes.' },
      { q: 'What is Petra\'s most famous facade, carved into a sandstone cliff, called?', a: ['Al-Khazneh (The Treasury)', 'The Parthenon', 'The Pantheon', 'Abu Simbel'], f: 'It\'s about 40 m tall.' },
      { q: 'Jordan\'s red desert, Wadi Rum, is nicknamed the...', a: ['Valley of the Moon', 'Garden of Stars', 'Red Ocean', 'Silent Canyon'], f: 'It has stood in for Mars in several films.' },
      { q: 'What is the capital of Jordan?', a: ['Amman', 'Aqaba', 'Petra', 'Irbid'], f: 'Amman was once known as Philadelphia in Roman times.' },
      { q: 'Jordan\'s only coastal city, Aqaba, sits on which sea?', a: ['Red Sea', 'Mediterranean Sea', 'Caspian Sea', 'Black Sea'], f: 'It\'s famous for coral reefs and diving.' },
      { q: 'In 2007 Petra was voted one of the...', a: ['New Seven Wonders of the World', 'Seven Ancient Wonders', 'Best beaches on Earth', 'Tallest cities in Asia'], f: 'Over 100 million votes were cast.' },
      { q: 'Which Jordanian city has some of the best-preserved Roman ruins outside Italy?', a: ['Jerash', 'Madaba', 'Karak', 'Zarqa'], f: 'It has an oval forum and a huge hippodrome.' },
    ],
  },
  {
    id: 'egypt', name: 'Egypt', sub: 'Giza', a: '#f2c14e', b: '#2a9d8f',
    prize: { name: 'Mini pyramid', icon: 'pyramid', desc: 'A tiny Great Pyramid, from the trip with Mom and Dad.' },
    intro: [
      ['mom', 'Jordan! Over here! Hop on, we saved you a camel.'],
      ['dad', 'Hats on, everyone. That sun is no joke.'],
      ['jordan', 'Mom! Dad! Camels and pyramids. After this, we\'re going INSIDE one.'],
      ['mom', 'Solve your puzzles first, sweetie. The pharaohs aren\'t going anywhere.'],
    ],
    stamp: ['mom', 'Look at you go! A mini pyramid for your suitcase. We love you!'],
    quiz: [
      { q: 'The Great Pyramid of Giza was built for which pharaoh?', a: ['Khufu', 'Tutankhamun', 'Ramses II', 'Cleopatra'], f: 'It was the tallest human-made structure for nearly 4,000 years.' },
      { q: 'Which is the only one of the Seven Wonders of the Ancient World still standing?', a: ['The Great Pyramid of Giza', 'The Colossus of Rhodes', 'The Lighthouse of Alexandria', 'The Hanging Gardens of Babylon'], f: 'It was originally covered in polished white limestone.' },
      { q: 'Which direction does the Nile flow?', a: ['North', 'South', 'East', 'West'], f: 'It ends in a huge delta on the Mediterranean.' },
      { q: 'Which artefact helped scholars finally read hieroglyphs?', a: ['The Rosetta Stone', 'The Dead Sea Scrolls', 'The Book of the Dead', 'The Narmer Palette'], f: 'It repeats one decree in hieroglyphs, Demotic and Greek.' },
      { q: 'How many humps does the dromedary camel of Egypt have?', a: ['One', 'Two', 'Three', 'None'], f: 'The hump stores fat, not water.' },
      { q: 'Who discovered Tutankhamun\'s tomb in 1922?', a: ['Howard Carter', 'Indiana Jones', 'Jean-François Champollion', 'Flinders Petrie'], f: 'It was in the Valley of the Kings, near Luxor.' },
      { q: 'The Great Sphinx has the body of which animal?', a: ['A lion', 'A bull', 'A falcon', 'A jackal'], f: 'It\'s carved from one huge piece of limestone bedrock.' },
      { q: 'Roughly how many stone blocks make up the Great Pyramid?', a: ['2.3 million', '23,000', '230,000', '23 million'], f: 'Blocks average around 2.5 tonnes each.' },
    ],
  },
  {
    id: 'fiji', name: 'Fiji', sub: 'South Pacific', a: '#18c7b5', b: '#ff7b54',
    prize: { name: 'Seashell lei', icon: 'lei', desc: 'A lei of seashells and hibiscus from the Fijian islands.' },
    intro: [
      ['jordan', 'Bula, Fiji! Turquoise water, palm trees and warm sand.'],
      ['jordan', 'Best puzzle office I\'ve ever had.'],
    ],
    stamp: ['jordan', 'Vinaka vakalevu (thank you very much)! A seashell lei for the suitcase.'],
    quiz: [
      { q: 'What is the most common Fijian greeting?', a: ['Bula!', 'Aloha!', 'Kia ora!', 'Talofa!'], f: 'Bula literally means "life", so it\'s a wish for good health.' },
      { q: 'Fiji is made up of roughly how many islands?', a: ['About 330', 'About 30', 'About 3,000', 'About 13'], f: 'Only about a third of them are inhabited.' },
      { q: 'What is the capital of Fiji?', a: ['Suva', 'Nadi', 'Apia', 'Nukuʻalofa'], f: 'Suva is on Viti Levu, Fiji\'s largest island.' },
      { q: 'In which sport did Fiji win its first ever Olympic gold medal, in 2016?', a: ['Rugby sevens', 'Swimming', 'Sailing', 'Athletics'], f: 'They won gold again in Tokyo in 2021.' },
      { q: 'Which famous line of longitude passes through Fiji\'s island of Taveuni?', a: ['The 180th meridian', 'The prime meridian', 'The Tropic of Cancer', 'The equator'], f: 'The International Date Line bends around Fiji so the whole country shares one date.' },
      { q: 'Which ocean surrounds Fiji?', a: ['Pacific', 'Indian', 'Atlantic', 'Southern'], f: 'Fiji is about 2,100 km north of New Zealand.' },
      { q: 'Fiji\'s Great Astrolabe Reef and Rainbow Reef are famous for...', a: ['Diving among colorful corals', 'Surfing giant waves', 'Ice fishing', 'Volcano hiking'], f: 'Fiji is nicknamed the soft coral capital of the world.' },
      { q: 'What is the currency of Fiji?', a: ['Fijian dollar', 'Fijian pound', 'Pacific franc', 'Rupee'], f: 'Fijian coins and notes show local animals and plants.' },
    ],
  },
  {
    id: 'australia', name: 'Australia', sub: 'Sydney', a: '#f4a261', b: '#2b8fd6',
    prize: { name: 'Kangaroo plush', icon: 'kangaroo', desc: 'A soft kangaroo, with a tiny joey in her pouch.' },
    intro: [
      ['jordan', 'G\'day, Sydney! The Opera House sails look just like the postcards.'],
      ['jordan', 'Upside down on the map and right side up in my heart. Let\'s puzzle!'],
    ],
    stamp: ['jordan', 'Stamp collected! A kangaroo plush hops into the suitcase. Cheers, mate!'],
    quiz: [
      { q: 'What is the capital of Australia?', a: ['Canberra', 'Sydney', 'Melbourne', 'Perth'], f: 'Canberra was chosen as a compromise between Sydney and Melbourne.' },
      { q: 'The Sydney Opera House was designed by an architect from which country?', a: ['Denmark', 'Australia', 'England', 'Sweden'], f: 'Jørn Utzon won the design competition in 1957.' },
      { q: 'What is a baby kangaroo called?', a: ['A joey', 'A kit', 'A cub', 'A pup'], f: 'A newborn joey is about the size of a jellybean.' },
      { q: 'Which Australian mammal lays eggs?', a: ['Platypus', 'Koala', 'Wombat', 'Kangaroo'], f: 'The echidna lays eggs too. Together they are the monotremes.' },
      { q: 'The Great Barrier Reef lies off the coast of which state?', a: ['Queensland', 'New South Wales', 'Victoria', 'Tasmania'], f: 'It\'s the world\'s largest coral reef system, visible from space.' },
      { q: 'Uluru, the giant red monolith, is made of what rock?', a: ['Sandstone', 'Granite', 'Basalt', 'Marble'], f: 'It changes color dramatically at sunrise and sunset.' },
      { q: 'What is the steel arch bridge next to the Opera House nicknamed?', a: ['The Coathanger', 'The Rainbow', 'The Big Banana', 'The Wishbone'], f: 'The Sydney Harbour Bridge opened in 1932.' },
      { q: 'What do koalas eat almost exclusively?', a: ['Eucalyptus leaves', 'Bamboo', 'Grass', 'Insects'], f: 'They sleep up to 20 hours a day to save energy.' },
    ],
  },
  {
    id: 'newzealand', name: 'New Zealand', sub: 'Aotearoa', a: '#46c46e', b: '#2f6fd6',
    prize: { name: 'Kiwi bird plush', icon: 'kiwi', desc: 'A fuzzy little kiwi, New Zealand\'s flightless friend.' },
    intro: [
      ['jordan', 'Kia ora, New Zealand! I\'m in a HELICOPTER over the mountains!'],
      ['jordan', 'Glaciers, lakes and fjords below me. Puzzles in the sky!'],
    ],
    stamp: ['jordan', 'Safe landing, and a stamp! A kiwi bird plush for the suitcase.'],
    quiz: [
      { q: 'What is the capital of New Zealand?', a: ['Wellington', 'Auckland', 'Christchurch', 'Queenstown'], f: 'It\'s the southernmost capital of a sovereign state.' },
      { q: 'In 1893, New Zealand became the first self-governing country to let women...', a: ['Vote in national elections', 'Drive cars', 'Go to university', 'Own property'], f: 'Kate Sheppard led the campaign. She\'s on the $10 note.' },
      { q: 'What is "Kia ora"?', a: ['A Māori greeting', 'A type of bird', 'A mountain', 'A dance'], f: 'It means "be well" and is used for hello and thanks.' },
      { q: 'What is the highest mountain in New Zealand?', a: ['Aoraki / Mount Cook', 'Mount Ruapehu', 'Mount Taranaki', 'Mount Aspiring'], f: 'It\'s about 3,724 m tall.' },
      { q: 'The kiwi bird is...', a: ['Flightless and nocturnal', 'A fast flyer', 'A sea bird', 'Active only at noon'], f: 'A kiwi egg can be about 20% of the mother\'s body weight.' },
      { q: 'Which famous fiord is in Fiordland National Park?', a: ['Milford Sound', 'Bay of Islands', 'Lake Taupō', 'Abel Tasman'], f: 'Rudyard Kipling called it the eighth wonder of the world.' },
      { q: 'The Hobbiton movie set is near which town?', a: ['Matamata', 'Rotorua', 'Napier', 'Dunedin'], f: 'There are 44 hobbit holes to wander through.' },
      { q: 'Which city is famous for bubbling mud pools and geysers?', a: ['Rotorua', 'Nelson', 'Invercargill', 'Hamilton'], f: 'The Pōhutu geyser can erupt up to 20 times a day.' },
    ],
  },
  {
    id: 'peru', name: 'Peru', sub: 'Machu Picchu', a: '#d1495b', b: '#5bb85d',
    prize: { name: 'Alpaca plush', icon: 'alpaca', desc: 'A fluffy alpaca wearing a woven Andean blanket.' },
    intro: [
      ['jordan', 'Hola, Peru! The last stop. Machu Picchu, floating in the clouds.'],
      ['jordan', 'These ruins have kept their secrets for 600 years. One last set of puzzles stands between me and the Golden Passport.'],
    ],
    stamp: ['jordan', 'The final stamp! And an alpaca plush to complete the suitcase.'],
    quiz: [
      { q: 'Which civilisation built Machu Picchu?', a: ['The Inca', 'The Maya', 'The Aztecs', 'The Olmecs'], f: 'It was built in the mid-1400s, likely as an estate for the emperor Pachacuti.' },
      { q: 'What was the capital of the Inca Empire?', a: ['Cusco', 'Lima', 'Quito', 'La Paz'], f: 'Its walls fit so tightly that a knife blade won\'t slide between the stones.' },
      { q: 'Lake Titicaca, shared by Peru and Bolivia, is known as the...', a: ['Highest navigable lake in the world', 'Deepest lake in the world', 'Saltiest lake on Earth', 'Largest lake in Africa'], f: 'It sits about 3,812 m above sea level.' },
      { q: 'Which giant ancient drawings in the Peruvian desert are best seen from the air?', a: ['The Nazca Lines', 'The Inca Trail', 'The Moai', 'The Sacsayhuamán walls'], f: 'They include a hummingbird, a monkey and a spider.' },
      { q: 'Which everyday food was first grown in the Andes of Peru?', a: ['The potato', 'Rice', 'Wheat', 'The banana'], f: 'Peru has around 3,000 to 4,000 potato varieties.' },
      { q: 'Which mighty river has its source in the Peruvian Andes?', a: ['The Amazon', 'The Nile', 'The Mississippi', 'The Yangtze'], f: 'More water flows through the Amazon than any other river.' },
      { q: 'What is the currency of Peru?', a: ['Sol', 'Peso', 'Real', 'Inti'], f: 'Sol means "sun" in Spanish.' },
      { q: 'Alpacas are related to which animal?', a: ['Camels', 'Sheep', 'Goats', 'Horses'], f: 'Llamas, alpacas, vicuñas and guanacos are all camelids.' },
    ],
  },
];

const PUZZLE_INFO = {
  flow:   { name: 'Routes',     how: 'Connect each pair of matching dots with a path. Paths can\'t cross, and every square must be filled.' },
  hue:    { name: 'Spectrum',   how: 'Swap tiles to put the colors back into a smooth gradient. Tiles with a dot are fixed. Tap two tiles to swap them, or drag one onto another.' },
  lights: { name: 'Lanterns',   how: 'Tapping a tile changes it and the four tiles touching it. Make every one glow.' },
  pipes:  { name: 'Waterworks', how: 'Tap tiles to rotate them. Connect every piece to the big circle in the middle, with no loose ends.' },
};

// ---------- local themes for each puzzle type ----------
// flow.style: tube | metro | water | road | sand | trail | night   (board look for Routes)
// hue.pal: four corner colours, top-left, top-right, bottom-left, bottom-right
// lights.obj: which pixel object lights up (see ART.LIGHTS); lights.on: its glow colour
// pipes.style: rail | water | stone | tunnel | metal
const THEMES = {
  germany: {
    flow:   { name: 'U-Bahn Lines', style: 'metro', say: 'Berlin\'s U-Bahn map is scrambled. Reconnect each line between its two stations.' },
    hue:    { name: 'Christmas Market', pal: ['#fff3c4', '#ffc233', '#ff6b5a', '#b5174a'], say: 'Sort the glowing stalls of a Berlin Weihnachtsmarkt back into order.' },
    lights: { name: 'Advent Stars', obj: 'star', on: '#ffd23f', say: 'Light every Herrnhut star, the paper Advent stars Germans hang at Christmas.' },
    pipes:  { name: 'Rail Network', style: 'rail', say: 'Connect every town to Berlin Hauptbahnhof so the ICE trains can run.' },
  },
  london: {
    flow:   { name: 'Tube Map', style: 'tube', say: 'Mind the gap! Draw each Underground line between its two stations.' },
    hue:    { name: 'Red Bus, Blue Sky', pal: ['#f4f7ff', '#8fb4ff', '#d93a3a', '#2a2a6a'], say: 'Sort the colors of a London evening, from double-decker red to twilight blue.' },
    lights: { name: 'Gas Lamps', obj: 'lamp', on: '#ffcf6b', say: 'A wizard has put out the old gas lamps. Wave your wand and light them all.' },
    pipes:  { name: 'Underground Tunnels', style: 'tunnel', say: 'Dig the tunnels so every Tube station links to the central line.' },
  },
  amsterdam: {
    flow:   { name: 'Canal Boats', style: 'water', say: 'Steer each canal boat to its matching dock without crossing another boat\'s route.' },
    hue:    { name: 'Tulip Fields', pal: ['#ffd23f', '#ff8fb8', '#f28c28', '#9b2fae'], say: 'Rows and rows of tulips. Put the colors back the way the farmers planted them.' },
    lights: { name: 'Tulip Bloom', obj: 'tulip', on: '#ff5a7a', say: 'Make every tulip in Gran Gran\'s garden bloom at the same time.' },
    pipes:  { name: 'Canal Locks', style: 'water', say: 'Open the locks so water from the Amstel reaches every canal.' },
  },
  poland: {
    flow:   { name: 'The Royal Road', style: 'road', say: 'Follow Kraków\'s cobbled Royal Road. Connect each pair of landmarks.' },
    hue:    { name: 'Baltic Amber', pal: ['#fff4d6', '#f2b632', '#e07a3a', '#6b2a16'], say: 'Polish amber glows from honey to cherry. Sort the stones by color.' },
    lights: { name: 'Salt Chandeliers', obj: 'chandelier', on: '#f4f1ff', say: 'Deep in the Wieliczka Salt Mine, light every chandelier carved from salt.' },
    pipes:  { name: 'Salt Mine Tunnels', style: 'tunnel', say: 'Link every chamber of the salt mine back to the main shaft.' },
  },
  italy: {
    flow:   { name: 'Roman Roads', style: 'road', say: 'All roads lead to Rome! Pave a road between each pair of matching milestones.' },
    hue:    { name: 'Gelato Counter', pal: ['#fff3e0', '#a8e6b0', '#ffb3c1', '#7a4a2a'], say: 'Vanilla, pistachio, strawberry, chocolate. Line the gelato up flavour by flavour.' },
    lights: { name: 'Venetian Lanterns', obj: 'lantern', on: '#ff9f43', say: 'Light every lantern along the Grand Canal for the evening gondolas.' },
    pipes:  { name: 'Roman Aqueducts', style: 'stone', say: 'Rebuild the aqueducts so water flows from the fountain to every corner of Rome.' },
  },
  greece: {
    flow:   { name: 'Island Ferries', style: 'water', say: 'Plot ferry routes across the Aegean between each pair of matching islands.' },
    hue:    { name: 'Aegean Blues', pal: ['#ffffff', '#bfe3ff', '#3d8ee6', '#0b2f73'], say: 'From whitewashed walls to the deepest sea. Sort every shade of Greek blue.' },
    lights: { name: 'Island Lighthouses', obj: 'lighthouse', on: '#fff3a0', say: 'Night is falling over the islands. Switch on every lighthouse.' },
    pipes:  { name: 'Island Water Mains', style: 'water', say: 'Pipe fresh water from the spring to every whitewashed house.' },
  },
  iceland: {
    flow:   { name: 'Ring Road', style: 'night', say: 'Drive Iceland\'s Ring Road under the northern lights. Connect each pair of stops.' },
    hue:    { name: 'Aurora', pal: ['#4fe0b0', '#c3f7e0', '#2a2f7a', '#a070f0'], say: 'Sort the dancing colors of the aurora borealis.' },
    lights: { name: 'Northern Lights', obj: 'aurora', on: '#4fe0b0', say: 'Wake up the northern lights over every mountain.' },
    pipes:  { name: 'Geothermal Pipes', style: 'metal', say: 'Pipe hot water from the geothermal plant to every home in Reykjavík.' },
  },
  israel: {
    flow:   { name: 'Old City Alleys', style: 'road', say: 'Wind through the stone alleys of Jerusalem\'s Old City between matching gates.' },
    hue:    { name: 'Jerusalem Stone', pal: ['#fbf0d6', '#e9c46a', '#a9d8f5', '#2f5fb0'], say: 'Golden stone meets bright sky. Sort the colors of the city.' },
    lights: { name: 'Oil Lamps', obj: 'oillamp', on: '#ffb347', say: 'Light every little clay oil lamp, the kind used here 2,000 years ago.' },
    pipes:  { name: 'Ancient Water Tunnels', style: 'stone', say: 'Like Hezekiah\'s Tunnel, carve channels that bring spring water into the city.' },
  },
  jordan: {
    flow:   { name: 'Desert Caravans', style: 'sand', say: 'Lead each caravan along the ancient trade routes to its matching oasis.' },
    hue:    { name: 'Rose-red Petra', pal: ['#fde6d6', '#f0a48c', '#c9665a', '#5a2420'], say: 'Petra\'s sandstone swirls from blush pink to deep red. Sort the layers.' },
    lights: { name: 'Petra by Night', obj: 'candle', on: '#ffb347', say: 'Light the candles that line the Siq for Petra by Night.' },
    pipes:  { name: 'Nabataean Channels', style: 'stone', say: 'The Nabataeans carved channels to bring water to Petra. Connect them all.' },
  },
  egypt: {
    flow:   { name: 'Camel Caravans', style: 'sand', say: 'Guide each camel caravan across the dunes to its matching pyramid.' },
    hue:    { name: 'Pharaoh\'s Treasure', pal: ['#fff4c4', '#f2c14e', '#2fb5a8', '#1d3a8a'], say: 'Gold, turquoise and lapis lazuli. Sort the treasure of the pharaohs.' },
    lights: { name: 'Tomb Torches', obj: 'torch', on: '#ff8c1a', say: 'Deep inside the pyramid it\'s pitch black. Light every torch.' },
    pipes:  { name: 'Nile Canals', style: 'water', say: 'Dig canals that carry the Nile\'s water to every field.' },
  },
  fiji: {
    flow:   { name: 'Outrigger Canoes', style: 'water', say: 'Paddle an outrigger canoe between each pair of matching islands.' },
    hue:    { name: 'Lagoon Sunset', pal: ['#ffe3a8', '#ff7b54', '#7fe8dc', '#0f7f9a'], say: 'Sort the colors of a Fijian sunset over the lagoon.' },
    lights: { name: 'Beach Torches', obj: 'torch', on: '#ffb347', say: 'Light the torches along the beach for a Fijian evening feast.' },
    pipes:  { name: 'Reef Channels', style: 'water', say: 'Open channels through the reef so the tide reaches every lagoon.' },
  },
  australia: {
    flow:   { name: 'Outback Tracks', style: 'outback', say: 'Drive red-dirt tracks across the outback between matching stations.' },
    hue:    { name: 'Outback Dusk', pal: ['#ffe0b0', '#f4a261', '#c1440e', '#4a2a7a'], say: 'Uluru at sunset glows every shade from gold to purple. Sort them.' },
    lights: { name: 'Southern Cross', obj: 'star', on: '#f4f7ff', say: 'Light every star of the Southern Cross, the stars on Australia\'s flag.' },
    pipes:  { name: 'Harbour Ferries', style: 'water', say: 'Connect every wharf in Sydney Harbour to Circular Quay.' },
  },
  newzealand: {
    flow:   { name: 'Great Walks', style: 'trail', say: 'Hike New Zealand\'s Great Walks. Connect each pair of huts.' },
    hue:    { name: 'Fiordland Greens', pal: ['#f0fbe8', '#9be38f', '#2f9e6a', '#16405f'], say: 'Ferns, forest and fiord. Sort every green of Aotearoa.' },
    lights: { name: 'Glowworm Caves', obj: 'glowworm', on: '#7ff7ff', say: 'In the Waitomo caves, wake up every glowworm on the ceiling.' },
    pipes:  { name: 'Glacier Streams', style: 'water', say: 'Guide the meltwater from the glacier into every valley stream.' },
  },
  peru: {
    flow:   { name: 'The Inca Trail', style: 'trail', say: 'Hike the Inca Trail. Connect each pair of matching ruins.' },
    hue:    { name: 'Andean Weaving', pal: ['#ffd23f', '#e63946', '#2a9d8f', '#6a2c8a'], say: 'Sort the bright threads of a hand-woven Andean blanket.' },
    lights: { name: 'Inti Sun Discs', obj: 'sun', on: '#ffc233', say: 'Light every golden sun disc to honour Inti, the Inca sun god.' },
    pipes:  { name: 'Inca Fountains', style: 'stone', say: 'Machu Picchu has a chain of 16 stone fountains. Get water flowing to all of them.' },
  },
};
COUNTRIES.forEach(c => { c.pz = THEMES[c.id]; });
const pzName = (c, type) => (c.pz && c.pz[type] ? c.pz[type].name : PUZZLE_INFO[type].name);
