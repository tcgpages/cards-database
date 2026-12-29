import { Card } from "../../../interfaces"
import Set from "../MMB-S"

const card: Card = {
	set: Set,
	name: { ja: "シャドーサークル" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "悪エネルギーがついているおたがいのポケモン全員の弱点は、すべてなくなる。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792386,
				tcgplayer: 606456,
			},
		},
	],
	rarity: "None",
}

export default card
