import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "うねりの大海" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーは、自分の番ごとに1回、自分の水ポケモンと雷ポケモン全員のHPを、それぞれ「30」回復してよい。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563822,
				tcgplayer: 603779,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563822,
				tcgplayer: 603779,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
