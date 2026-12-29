import { Card } from "../../../interfaces"
import Set from "../MMB-P"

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
				cardmarket: 792485,
				tcgplayer: 606402,
			},
		},
	],
	rarity: "None",
}

export default card
