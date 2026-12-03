// Hand-written intro copy: keeps programmatic pages from being boilerplate.
export const YEAR_COPY: Record<number, string> = {
  1986: "Teddy Ruxpin talked, Transformers rolled and Cabbage Patch Kids were still a hot ticket.",
  1987: "Lazer Tag turned backyards into game fields and Dino-Riders put riders on dinosaurs.",
  1988: "Mall Madness put a talking shopping spree on the kitchen table.",
  1989: "The Ninja Turtles were breaking out, and action figures went with them.",
  1990: "Ninja Turtles everywhere: figures, vans and lairs to build stories around.",
  1991: "Polly Pocket fit whole worlds in a palm and Hot Wheels filled pockets.",
  1992: "Totally Hair Barbie arrived, hair gel and all.",
  1993: "Dinosaur fever, plus K'NEX for kids who liked to build big.",
  1994: "Power Rangers took over, Sky Dancers took flight and Beanie Babies appeared.",
  1995: "Toy Story brought the toy box to the big screen.",
  1996: "Tickle Me Elmo was the one everybody was hunting for.",
  1997: "Bop It tested reflexes and Beanie Babies ruled the playground.",
  1998: "Furby started talking back.",
  1999: "Pokémon cards were being traded everywhere and Bionicle was on the way.",
  2000: "Razor scooters took over the sidewalk.",
  2001: "Harry Potter, Bionicle and Yu-Gi-Oh! filled the toy aisle.",
  2002: "Beyblades spun on every flat surface and Bratz challenged Barbie.",
  2003: "Bubbles, building sets and plenty to do outside.",
  2004: "Wooden trains, LEGO and board games held their ground.",
  2005: "Transformers came around again, and scooters and board games kept going.",
  2006: "The last year on our shelf, with Elmo back in a big way.",
};
export const AGE_COPY: Record<string, { label: string; intro: string }> = {
  "0-3": { label: "Ages 0–3", intro: "Chunky, simple and made for small hands. Check the label for small parts before anything goes to a child under three." },
  "4-7": { label: "Ages 4–7", intro: "Big imagination years: figures, dolls, first building sets and games you can learn in one sitting." },
  "8-12": { label: "Ages 8–12", intro: "Kids this age want a challenge: strategy games, harder builds, trading cards and things with wheels." },
  "13-plus": { label: "Ages 13+", intro: "Harder to impress: strategy games, card collecting, big builds and games the whole family can lose at." },
};
export const CAT_COPY: Record<string, { label: string; intro: string }> = {
  "action-figures": { label: "Action Figures", intro: "Heroes, villains and the vehicles they crash. Good for kids who tell stories out loud." },
  dolls: { label: "Dolls", intro: "Barbie, American Girl, Cabbage Patch and Polly Pocket, each a different kind of pretend." },
  building: { label: "Building & Construction", intro: "LEGO, K'NEX, Lincoln Logs and wooden railways. For the kid who takes things apart." },
  "board-games": { label: "Board & Card Games", intro: "Family game night. Most need nothing but a table and someone to play with." },
  outdoor: { label: "Outdoor & Active", intro: "Scooters, water blasters and backyard games. For burning energy before dinner." },
  electronics: { label: "Electronic Toys", intro: "Toys that talk, beep and test reflexes, with no video games or apps required." },
  vehicles: { label: "Vehicles & Ride-Ons", intro: "Hot Wheels, Tonka trucks, RC cars and ride-on jeeps." },
  plush: { label: "Plush & Stuffed Animals", intro: "Beanie Babies, Care Bears, Furby and Elmo, for hugging and hauling around." },
  collectibles: { label: "Collectibles & Cards", intro: "Pokémon, Magic, Pogs and more. Collecting, sorting and trading." },
  creative: { label: "Arts & Crafts", intro: "Etch A Sketch, Play-Doh, Spirograph and Lite-Brite, for quiet afternoons." },
  puzzles: { label: "Puzzles & Brain Teasers", intro: "Rubik's Cube and its cousins, for stubborn kids and their stubborn parents." },
  preschool: { label: "Preschool & Baby", intro: "Fisher-Price, Playskool and Little Tikes basics for the littlest ones." },
};
export const DECADE_COPY: Record<string, { label: string; from: number; to: number; intro: string }> = {
  "late-80s": { label: "Late 80s (1986–1989)", from: 1986, to: 1989, intro: "Cartoon heroes, big-haired dolls and chunky, colorful plastic." },
  "90s": { label: "The 90s (1990–1999)", from: 1990, to: 1999, intro: "Turtles, Power Rangers, Beanie Babies and Pokémon cards." },
  "early-2000s": { label: "Early 2000s (2000–2006)", from: 2000, to: 2006, intro: "Razor scooters, Bratz, Beyblade and Bionicle." },
};
