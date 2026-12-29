import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "フラダリの奥の手" },
	illustrator: "Hitoshi Ariga",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいのプレイヤーは、それぞれ、自分のトラッシュにあるすべてのカード（「フラダリの奥の手」をのぞく）を山札にもどす。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564044,
				tcgplayer: 603600,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564044,
				tcgplayer: 603600,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
