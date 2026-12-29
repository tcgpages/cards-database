import { Card } from "../../../interfaces"
import Set from "../DPt3-Sl"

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
			thirdParty: { cardmarket: 676466 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 676466 },
		},
	],
	rarity: "None",
}

export default card
