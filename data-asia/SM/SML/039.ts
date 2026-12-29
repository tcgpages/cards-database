import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "きずぐすり" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のポケモン1匹のHPを「30」回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564733,
				tcgplayer: 596466,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
