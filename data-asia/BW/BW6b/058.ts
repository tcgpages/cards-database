import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "パソコン通信" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "このカードは、自分の手札を2枚トラッシュしなければ使えない。\n自分の山札から好きなカードを1枚選び、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568510,
				tcgplayer: 601641,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 568510,
				tcgplayer: 601641,
			},
		},
	],
	rarity: "Rare",
}

export default card
