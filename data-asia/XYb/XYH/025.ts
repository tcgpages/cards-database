import { Card } from "../../../interfaces"
import Set from "../XYH"

const card: Card = {
	set: Set,
	name: { ja: "フェアリーガーデン" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "妖エネルギーがついているおたがいのポケモン全員のにげるために必要なエネルギーは、すべてなくなる。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562917,
				tcgplayer: 605418,
			},
		},
	],
	rarity: "None",
}

export default card
