import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "きずぐすり" },
	illustrator: "Ayaka Yoshida",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のポケモン1匹のHPを「30」回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801373,
				tcgplayer: 630284,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
