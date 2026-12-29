import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "オールナイトパーティ" },
	illustrator: "Hitoshi Ariga",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーは、自分の番ごとに1回、自分のバトルポケモンのねむりを回復してよい。その場合、回復したポケモンのHPを「30」回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602044,
				cardmarket: 553414,
			},
		},
	],
	rarity: "Promo",
}

export default card
