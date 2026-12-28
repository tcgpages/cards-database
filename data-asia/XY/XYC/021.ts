import { Card } from "../../../interfaces"
import Set from "../XYC"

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
				cardmarket: 563935,
				tcgplayer: 605155,
			},
		},
	],
	rarity: "None",
}

export default card
