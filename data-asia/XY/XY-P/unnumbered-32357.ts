import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "センパイとコウハイ" },
	illustrator: "Megumi Mizutani",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "このカードは、前の相手の番に、自分のポケモンがきぜつしていなければ使えない。\n自分の山札から好きなカードを2枚まで選び、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "reverse",
			foil: "mirror",
		},
	],
	rarity: "Promo",
}

export default card
