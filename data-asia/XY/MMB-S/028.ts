import { Card } from "../../../interfaces"
import Set from "../MMB-S"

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
				cardmarket: 792358,
				tcgplayer: 606440,
			},
		},
	],
	rarity: "None",
}

export default card
