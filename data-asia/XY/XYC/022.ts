import { Card } from "../../../interfaces"
import Set from "../XYC"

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
				cardmarket: 563936,
				tcgplayer: 605156,
			},
		},
	],
	rarity: "None",
}

export default card
