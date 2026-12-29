import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "白銀の鏡" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモン（「ポケモンEX」をのぞく）は、相手の「プラズマ団」のポケモンからワザのダメージや効果を受けない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567581,
				tcgplayer: 602772,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567581,
				tcgplayer: 602772,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
