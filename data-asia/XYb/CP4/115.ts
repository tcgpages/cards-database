import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "ライボルトソウルリンク" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガライボルトEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562794,
				tcgplayer: 605612,
			},
		},
	],
	rarity: "None",
}

export default card
