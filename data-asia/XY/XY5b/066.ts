import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "アオギリの切り札" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "このカードは、自分の手札がこのカード1枚だけのときにしか使えない。\n自分のトラッシュから水ポケモンを1枚選び、ベンチに出す。その後、自分の山札を5枚引く。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563820,
				tcgplayer: 603725,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563820,
				tcgplayer: 603725,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
