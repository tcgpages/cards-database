import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "センパイとコウハイ" },
	illustrator: "Hitoshi Ariga",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "このカードは、前の相手の番に、自分のポケモンがきぜつしていなければ使えない。\n自分の山札から好きなカードを2枚まで選び、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563911,
				tcgplayer: 603710,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563911 },
		},
	],
	rarity: "Ultra Rare",
}

export default card
