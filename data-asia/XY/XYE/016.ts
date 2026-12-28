import { Card } from "../../../interfaces"
import Set from "../XYE"

const card: Card = {
	set: Set,
	name: { ja: "きずぐすり" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のポケモンを1匹選び、HPを「30」回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563465,
				tcgplayer: 605271,
			},
		},
	],
	rarity: "None",
}

export default card
