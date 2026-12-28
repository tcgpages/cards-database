import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ギンガ団の発明G-107 ワザマシンG" },
	illustrator: "Makoto Imai",
	category: "Trainer",
	trainerType: "Technical Machine",

	effect: { ja: "このカードは、SPポケモンにしかつけられない。SPポケモンについていないなら、このカードをトラッシュ。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678157,
				tcgplayer: 607219,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 678157 },
		},
	],
	rarity: "Uncommon",
}

export default card
