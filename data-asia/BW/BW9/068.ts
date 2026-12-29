import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "シルバーバングル" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモン（「ポケモンEX」をのぞく）が使うワザの、バトル場の「ポケモンEX」へのダメージは「+30」される。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567580,
				tcgplayer: 602771,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567580,
				tcgplayer: 602771,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
