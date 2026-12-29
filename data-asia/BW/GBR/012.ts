import { Card } from "../../../interfaces"
import Set from "../GBR"

const card: Card = {
	set: Set,
	name: { ja: "大きなマント" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンの最大HPは「20」大きくなる。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604862,
				cardmarket: 568969,
			},
		},
	],
	rarity: "None",
}

export default card
