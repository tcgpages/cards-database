import { Card } from "../../../interfaces"
import Set from "../S-P"

const card: Card = {
	set: Set,
	name: { ja: "ダウジングマシン" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "このカードは、自分の手札を2枚トラッシュしなければ使えない。\n自分のトラッシュからトレーナーズを1枚選び、相手に見せてから、手札に加える。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 597514,
				cardmarket: 696020,
			},
		},
	],
	rarity: "Promo",
}

export default card
