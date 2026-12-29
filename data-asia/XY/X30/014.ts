import { Card } from "../../../interfaces"
import Set from "../X30"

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
				cardmarket: 564425,
				tcgplayer: 606014,
			},
		},
	],
	rarity: "None",
}

export default card
