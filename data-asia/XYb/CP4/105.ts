import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "バトルサーチャー" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュからサポートを1枚選び、相手に見せてから、手札に加える。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562784,
				tcgplayer: 605602,
			},
		},
	],
	rarity: "None",
}

export default card
