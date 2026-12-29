import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ギンガ団の発明G-109 SPレーダー" },
	illustrator: "Kent Kanetsuna",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "自分の手札を1枚、山札にもどす。\n自分の山札のSPポケモンを1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。\n（自分の手札がこのカード1枚だけなら、このカードは使えない。）",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678156,
				tcgplayer: 607220,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 678156 },
		},
	],
	rarity: "Uncommon",
}

export default card
