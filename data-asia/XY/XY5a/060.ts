import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ダートじてんしゃ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を上から2枚見て、どちらか1枚を選び、手札に加える。残りのカードはトラッシュする。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563894,
				tcgplayer: 603643,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563894 },
		},
	],
	rarity: "Uncommon",
}

export default card
