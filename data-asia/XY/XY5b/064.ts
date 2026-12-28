import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "カイオーガソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「ゲンシカイオーガEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563818,
				tcgplayer: 603763,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563818 },
		},
	],
	rarity: "Uncommon",
}

export default card
