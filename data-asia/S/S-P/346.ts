import { Card } from "../../../interfaces"
import Set from "../S-P"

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
				tcgplayer: 597511,
				cardmarket: 696016,
			},
		},
	],
	rarity: "Promo",
}

export default card
