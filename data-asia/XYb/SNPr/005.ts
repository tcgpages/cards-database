import { Card } from "../../../interfaces"
import Set from "../SNPr"

const card: Card = {
	set: Set,
	name: { ja: "タウンマップ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のサイドをすべてオモテにする。（対戦が終わるまで、そのサイドはオモテのまま。）" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563268,
				tcgplayer: 606550,
			},
		},
	],
	rarity: "None",
}

export default card
