import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "クチートソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガクチートEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602092,
				cardmarket: 553648,
			},
		},
	],
	rarity: "Promo",
}

export default card
