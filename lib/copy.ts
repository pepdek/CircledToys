// Hand-written intro copy: keeps programmatic pages from being boilerplate.
export const YEAR_COPY: Record<number, string> = {
  1986: "The year Teddy Ruxpin talked, Transformers hit their stride and Cabbage Patch Kids still had parents queuing. Toy aisles were saturated with cartoon tie-ins and plastic that could take a punch.",
  1987: "Lazer Tag turned backyards into battlefields and Dino-Riders put lasers on dinosaurs. Saturday-morning cartoons were still the best marketing department in the business.",
  1988: "Nintendo's grey box was taking over living rooms, while Mall Madness taught a generation to shop competitively. The last gasp of 80s excess in toys.",
  1989: "The Game Boy launched and the Turtles were about to break everything. This is the hinge year between 80s cartoons and the 90s boom.",
  1990: "The Ninja Turtles are everywhere, Super Soakers are on the horizon and the Super Nintendo is a rumor. Plastic got louder, cheaper and more collectible.",
  1991: "Polly Pocket debuted, the Genesis was fighting Nintendo and Hot Wheels kept a million pockets heavy. Wrestling figures flexed in every toy aisle.",
  1992: "Totally Hair Barbie became the best-selling Barbie ever, and Mighty Morphin-style spandex wasn't far off. Hasbro and Mattel were in a collecting arms race.",
  1993: "Jurassic Park gave every kid a dinosaur obsession, and K'NEX coasters hit the playroom. The birth year of the 90s toy aisle as we remember it.",
  1994: "Power Rangers conquered Christmas, Sky Dancers flew into houseplants and Beanie Babies quietly debuted. One of the most iconic years in analog toy history.",
  1995: "Toy Story changed how toys were made and sold, while Pokémon was still three years from US shores. The PlayStation arrived to give kids a new reason to stay inside.",
  1996: "Tickle Me Elmo caused stampedes and Nintendo 64 arrived to rewrite living-room rules. Beanie Babies were on the verge of mania.",
  1997: "Tamagotchi beeped in every classroom and Beanie Babies became a financial instrument. Bop It, Giga Pets and gel pens defined the playground economy.",
  1998: "Furby arrived, Game Boy Color hit shelves and the Pokémon storm was about to break. Toy stores were peak chaos.",
  1999: "Pokémon cards and Pikachu everywhere, plus Y2K anxiety and the dawn of Bionicle. The last gloriously analog Christmas of the century.",
  2000: "Razor scooters took over sidewalks and the PlayStation 2 turned living rooms into game rooms. Yet most kids still played outside.",
  2001: "Harry Potter hit toy shelves, Bionicle conquered LEGO fans and Yu-Gi-Oh! quietly spread. A year of franchise-driven toys in boxes with big logos.",
  2002: "Beyblade spun through every school and Bratz challenged Barbie. Star Wars returned with Episode II and new figure waves.",
  2003: "Gazillion Bubbles and Game Boy Advance SP were the gifts of the year. The analog toy was still holding its own against digital competition.",
  2004: "Tamagotchi Connection and the Nintendo DS arrived. Wooden trains, Lego and cardboard games still had floor space, even as screens grew.",
  2005: "PSP, Guitar Hero and Transformers revivals were big, but the neighborhood still needed scooters and board games. The final peak before smartphone culture.",
  2006: "The last full toy year before the iPhone: Nintendo DS Lite, Elmo's rolling comeback and Webkinz. Everything in this collection fits just before the smartphone era.",
};
export const AGE_COPY: Record<string, { label: string; intro: string }> = {
  "0-3": { label: "Ages 0–3", intro: "Babies and toddlers: sturdy plastic, wooden trains, chunky blocks and plush that survived a thousand naps. These are the toys that parents trusted and kids chewed." },
  "4-7": { label: "Ages 4–7", intro: "Imagination years: action figures, dolls, early building sets and playground games. This is where most of the era's big franchises aimed their ad budgets." },
  "8-12": { label: "Ages 8–12", intro: "Collecting, battling and building: trading cards, handheld games, bikes, scooters and complex sets. The sweet spot for 90s nostalgia." },
  "13-plus": { label: "Ages 13+", intro: "Teens and adults: consoles, collectible cards, display-worthy figures and games that grown-ups still play. Nostalgia you can actually use." },
};
export const CAT_COPY: Record<string, { label: string; intro: string }> = {
  "action-figures": { label: "Action Figures", intro: "From Turtles to Transformers, the era's figures were bigger, brighter and more heavily marketed than anything before. Think 5-inch heroes, big vehicles and enemies with real menace." },
  dolls: { label: "Dolls", intro: "Barbie, American Girl, Cabbage Patch and Polly Pocket defined the era's doll aisle. Each represented a slightly different idea of play: fashion, history, adoption or pocket-sized worlds." },
  building: { label: "Building & Construction", intro: "LEGO's golden age, K'NEX coasters, Lincoln Logs and wooden railways. These sets taught spatial reasoning with zero screens." },
  "board-games": { label: "Board & Card Games", intro: "Family-night classics and the party games of the 90s. They still work on a table, with no battery." },
  outdoor: { label: "Outdoor & Active", intro: "Scooters, Super Soakers, bikes and backyard games. These toys sent kids out of the house until the streetlights came on." },
  electronics: { label: "Pre-Smartphone Electronics", intro: "Game Boys, Tamagotchi and early consoles: gadgets that were electronic but not connected. They did one thing, and they did it well." },
  vehicles: { label: "Vehicles & Ride-Ons", intro: "Hot Wheels, Tonka steel trucks, RC cars and power-wheel jeeps. Toys with wheels never went out of style." },
  plush: { label: "Plush & Stuffed Animals", intro: "Beanie Babies, Furby, Care Bears and Elmo: the soft toys that drove shortages and shelf space alike." },
  collectibles: { label: "Collectibles & Cards", intro: "Pokémon, Magic, Pogs and Beanie Babies: the collecting craze that trained a generation to hunt for rares." },
  creative: { label: "Arts & Crafts", intro: "Etch A Sketch, Play-Doh, Spirograph and Lite-Brite: quiet, analog creativity." },
  puzzles: { label: "Puzzles & Brain Teasers", intro: "Rubik's Cube and its cousins: twisty, stubborn and strangely addictive." },
  preschool: { label: "Preschool & Baby", intro: "Fisher-Price, Playskool and Little Tikes: toddler gear that parents still keep for the next kid." },
};
export const DECADE_COPY: Record<string, { label: string; from: number; to: number; intro: string }> = {
  "late-80s": { label: "Late 80s (1986–1989)", from: 1986, to: 1989, intro: "Cartoon tie-ins, big-hair dolls and the first 8-bit consoles. Toys were colorful, chunky and sold with a Saturday-morning cartoon." },
  "90s": { label: "The 90s (1990–1999)", from: 1990, to: 1999, intro: "The peak decade: Turtles, Power Rangers, Beanie Babies, Pokémon and Game Boy. The most nostalgic aisles in toy history." },
  "early-2000s": { label: "Early 2000s (2000–2006)", from: 2000, to: 2006, intro: "Razor scooters, Bratz, Beyblade and the last wave of toys before the iPhone arrived in 2007." },
};
