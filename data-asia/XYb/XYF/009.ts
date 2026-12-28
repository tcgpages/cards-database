import { Card } from "../../../interfaces"
import Set from "../XYF"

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
				cardmarket: 563245,
				tcgplayer: 605360,
			},
		},
	],
	rarity: "None",
}

export default card
