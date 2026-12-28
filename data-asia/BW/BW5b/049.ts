import { Card } from "../../../interfaces"
import Set from "../BW5b"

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
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569123,
				tcgplayer: 601533,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569123 },
		},
	],
	rarity: "Uncommon",
}

export default card
