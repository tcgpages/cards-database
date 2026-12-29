import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "スイレン" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "水エネルギーがついている自分のポケモン全員のHPを、それぞれ「50」回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598113,
				cardmarket: 468549,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
}

export default card
