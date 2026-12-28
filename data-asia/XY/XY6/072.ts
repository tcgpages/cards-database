import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "こうかくレンズ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが使うワザの、相手のベンチポケモンへのダメージは、弱点・抵抗力の計算をする。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563681,
				tcgplayer: 603889,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563681,
				tcgplayer: 603889,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
