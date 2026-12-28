import { Card } from "../../../interfaces"
import Set from "../XYH"

const card: Card = {
	set: Set,
	name: { ja: "タブンネソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガタブンネEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562908,
				tcgplayer: 605435,
			},
		},
	],
	rarity: "None",
}

export default card
