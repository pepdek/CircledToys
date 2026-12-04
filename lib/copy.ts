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
// Age bands are only for the year x age guides. Everything shoppers see uses single ages (AGE_COPY below).
export const BAND_COPY: Record<string, { label: string; intro: string }> = {
  "0-3": { label: "Ages 0–3", intro: "Big pieces, simple jobs: stack it, push it, drop it, do it again. Repetition is the point. Check the label for small parts before anything goes to a child under three." },
  "4-7": { label: "Ages 4–7", intro: "The pretend years. A figure becomes a hero and the couch becomes a mountain. Look for toys with no single right way to play, and games you can teach in one sitting." },
  "8-12": { label: "Ages 8–12", intro: "Old enough for real rules and harder builds. Pick something that takes more than one afternoon, or that needs a second player." },
  "13-plus": { label: "Ages 13+", intro: "Harder to impress, still happy to win. Strategy games, big builds and anything the whole family can lose at together." },
};
export const CAT_COPY: Record<string, { label: string; intro: string }> = {
  "action-figures": { label: "Action figures", intro: "Heroes, villains and the vehicles they crash. For the kid who narrates everything out loud." },
  dolls: { label: "Dolls", intro: "Barbie, American Girl, Cabbage Patch and Polly Pocket. Different sizes of pretend, from pocket worlds to a friend at the table." },
  building: { label: "Building", intro: "LEGO, K'NEX, Lincoln Logs and wooden railways. Build it, knock it down, build it better." },
  "board-games": { label: "Board and card games", intro: "Family game night, no charger required. This is where kids practice losing with people who love them." },
  outdoor: { label: "Outdoor and active", intro: "Scooters, water blasters and backyard games. For burning it off before dinner." },
  electronics: { label: "Electronic toys", intro: "Toys that talk, beep and test reflexes, without video games or apps. Louder than the rest of the shelf, so choose with your ears." },
  vehicles: { label: "Vehicles and ride-ons", intro: "Hot Wheels, Tonka trucks, RC cars and ride-on jeeps. Floor, driveway or sandbox, something is going somewhere." },
  plush: { label: "Plush", intro: "Care Bears, Beanie Babies, Furby and Elmo. Some are for hugging. Some have opinions." },
  collectibles: { label: "Collectibles and cards", intro: "Pokémon, Magic, Pogs and more. Sorting and trading can be great; the urge to buy one more pack is real, so set the limit first." },
  creative: { label: "Arts and crafts", intro: "Etch A Sketch, Play-Doh, Spirograph and Lite-Brite. For quiet afternoons and proud displays on the fridge." },
  puzzles: { label: "Puzzles", intro: "Rubik's Cube and its cousins. For stubborn kids and the parents they got it from." },
  preschool: { label: "Preschool and baby", intro: "Fisher-Price, Playskool and Little Tikes basics. Sturdy things for people who test everything by throwing it." },
};
export const DECADE_COPY: Record<string, { label: string; from: number; to: number; intro: string }> = {
  "late-80s": { label: "Late 80s (1986–1989)", from: 1986, to: 1989, intro: "Cartoon heroes, big-haired dolls and plastic in colors you could see from space." },
  "90s": { label: "The 90s (1990–1999)", from: 1990, to: 1999, intro: "Turtles, Power Rangers, Beanie Babies and Pokémon cards. Trade wisely." },
  "early-2000s": { label: "Early 2000s (2000–2006)", from: 2000, to: 2006, intro: "Razor scooters, Bratz, Beyblade and Bionicle. Mind your ankles." },
};

// One page per age. 13 means 13 and up. Plain, general copy: no product claims.
export const AGE_COPY: Record<string, { label: string; intro: string }> = {
  "1": { label: "1-year-olds", intro: "First toys are for stacking, shaking, pushing and dropping. Anything with small parts is out, so check every label." },
  "2": { label: "2-year-olds", intro: "Twos want to push, pile up and pretend. Chunky blocks, wooden trains and ride-ons suit small hands. Check the label for small parts." },
  "3": { label: "3-year-olds", intro: "Threes start playing alongside other kids: simple games, dolls, play sets and a first set of wheels. Small parts still matter, so read the label." },
  "4": { label: "4-year-olds", intro: "Pretend play takes off at four. Figures, dolls, dress-up and first games with one or two rules." },
  "5": { label: "5-year-olds", intro: "Fives can follow rules and finish a game. This is the age for first board games, bigger building sets and anything with wheels." },
  "6": { label: "6-year-olds", intro: "Sixes can learn a game in one sitting, which opens up card games, board games and bigger builds, plus the figures they already love." },
  "7": { label: "7-year-olds", intro: "Sevens can stay with a longer game or a set with a lot of pieces. Simple strategy starts to be fun." },
  "8": { label: "8-year-olds", intro: "Eights want a challenge: harder builds, trading cards, bikes and scooters, and games where planning pays off." },
  "9": { label: "9-year-olds", intro: "Collecting and competing take over at nine: card games, detailed builds and games where you plan a few moves ahead." },
  "10": { label: "10-year-olds", intro: "Tens are often ready for the grown-up version of a game, a big build, or gear for outside." },
  "11": { label: "11-year-olds", intro: "Fewer toys here are aimed at eleven, so this page is short. Strategy games, collectibles and big builds still fit." },
  "12": { label: "12-year-olds", intro: "Few toys here are aimed squarely at twelve, so the list is short. Games and collectibles that work for any age fill most of it." },
  "13": { label: "13 and older", intro: "A short list for older kids and the grown-ups who still play: strategy games, card collecting and things worth building." },
};
