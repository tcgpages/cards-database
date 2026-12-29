import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "ゲンガーソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガゲンガーEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562790,
				tcgplayer: 605608,
			},
		},
	],
	rarity: "None",
}

export default card
