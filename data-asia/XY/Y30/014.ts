import { Card } from "../../../interfaces"
import Set from "../Y30"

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
				cardmarket: 564407,
				tcgplayer: 605445,
			},
		},
	],
	rarity: "None",
}

export default card
