import { Card } from "../../../interfaces"
import Set from "../XYD"

const card: Card = {
	set: Set,
	name: { ja: "レックウザソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガレックウザEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563712,
				tcgplayer: 605182,
			},
		},
	],
	rarity: "None",
}

export default card
