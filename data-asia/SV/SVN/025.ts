import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "ガチガチバンド" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけている1進化ポケモンが、相手のポケモンから受けるワザのダメージは「-30」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 807567,
				tcgplayer: 632809,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
