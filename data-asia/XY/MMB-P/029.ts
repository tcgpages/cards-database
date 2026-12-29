import { Card } from "../../../interfaces"
import Set from "../MMB-P"

const card: Card = {
	set: Set,
	name: { ja: "はかせのてがみ" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札から基本エネルギーを2枚まで選び、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792461,
				tcgplayer: 606396,
			},
		},
	],
	rarity: "None",
}

export default card
