import { Card } from "../../../interfaces"
import Set from "../20th"

const card: Card = {
	set: Set,
	name: { ja: "げんきのかたまり" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュからポケモンを1枚選び、相手に見せてから、山札の上にもどす。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563083,
				tcgplayer: 605233,
			},
		},
	],
	rarity: "None",
}

export default card
