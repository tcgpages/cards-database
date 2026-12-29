import { Card } from "../../../interfaces"
import Set from "../MMB-S"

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
			thirdParty: {
				cardmarket: 792372,
				tcgplayer: 606481,
			},
		},
	],
	rarity: "None",
}

export default card
