import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "アオギリの切り札" },
	illustrator: "Hitoshi Ariga",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "このカードは、自分の手札がこのカード1枚だけのときにしか使えない。\n自分のトラッシュから水ポケモンを1枚選び、ベンチに出す。その後、自分の山札を5枚引く。" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563831,
				tcgplayer: 603726,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563831 },
		},
	],
	rarity: "Ultra Rare",
}

export default card
