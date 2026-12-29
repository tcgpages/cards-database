import { Card } from "../../../interfaces"
import Set from "../MMB-S"

const card: Card = {
	set: Set,
	name: { ja: "バトルサーチャー" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュからサポートを1枚選び、相手に見せてから、手札に加える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792364,
				tcgplayer: 606442,
			},
		},
	],
	rarity: "None",
}

export default card
