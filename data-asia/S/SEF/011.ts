import { Card } from "../../../interfaces"
import Set from "../SEF"

const card: Card = {
	set: Set,
	name: { ja: "きずぐすり" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のポケモンを1匹選び、HPを「30」回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 523665,
				tcgplayer: 594292,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
