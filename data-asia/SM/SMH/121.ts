import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ナタネ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "草エネルギーがついている自分のポケモン1匹のHPを「80」回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564999,
				tcgplayer: 599337,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
}

export default card
