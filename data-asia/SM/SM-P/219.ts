import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "エーテル財団職員" },
	illustrator: "take",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分のトラッシュにある、名前に「アローラ」とつくポケモンを3枚、相手に見せてから、手札に加える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598296,
				cardmarket: 469654,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
}

export default card
