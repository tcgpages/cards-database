import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "マツブサの隠し玉" },
	illustrator: "Hitoshi Ariga",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "このカードは、自分の手札がこのカード1枚だけのときにしか使えない。\n自分のトラッシュから闘ポケモンを1枚選び、ベンチに出す。その後、自分の山札を5枚引く。" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563912,
				tcgplayer: 603679,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563912,
				tcgplayer: 603679,
			},
		},
	],
	rarity: "Ultra Rare",
}

export default card
