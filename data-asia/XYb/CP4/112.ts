import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "ジュカインソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガジュカインEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562791,
				tcgplayer: 605609,
			},
		},
	],
	rarity: "None",
}

export default card
