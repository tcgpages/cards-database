import { Card } from "../../../interfaces"
import Set from "../MMB-P"

const card: Card = {
	set: Set,
	name: { ja: "ゲンガーソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガゲンガーEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792472,
				tcgplayer: 606423,
			},
		},
	],
	rarity: "None",
}

export default card
