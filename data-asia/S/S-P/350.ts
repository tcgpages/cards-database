import { Card } from "../../../interfaces"
import Set from "../S-P"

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
			thirdParty: {
				tcgplayer: 597515,
				cardmarket: 696021,
			},
		},
	],
	rarity: "Promo",
}

export default card
