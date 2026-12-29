import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "レベルMAX" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "コインを1回投げオモテなら、自分の山札から、自分のポケモン1匹からレベルアップする「ポケモンLV.X」を1枚選び、そのポケモンの上にのせ、レベルアップさせる。その後、山札を切る。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678684,
				tcgplayer: 607099,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678684,
				tcgplayer: 607099,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
