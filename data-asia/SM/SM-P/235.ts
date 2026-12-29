import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "リターンラベル" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "相手のトラッシュにある好きなカードを1枚、相手に見せてから、相手の山札の下にもどす。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598312,
				cardmarket: 469759,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
}

export default card
