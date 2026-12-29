import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "スピアーソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガスピアーEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 562792 },
		},
	],
	rarity: "None",
}

export default card
