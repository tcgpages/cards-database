import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ゴジカ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分のバトルポケモンをベンチポケモンと入れ替える。その後、ベンチに入れ替えたポケモンのHPを「30」回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602103,
				cardmarket: 553703,
			},
		},
	],
	rarity: "Promo",
}

export default card
