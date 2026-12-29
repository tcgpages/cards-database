import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "クリスタルウォール" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけている「ブラックキュレムEX」の最大HPは「300」になる。" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568757,
				tcgplayer: 601577,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 568757,
				tcgplayer: 601577,
			},
		},
	],
	rarity: "Rare",
}

export default card
