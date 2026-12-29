import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "スペシャルチャージ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュから特殊エネルギーを2枚選び、相手に見せてから、山札にもどす。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562609,
				tcgplayer: 603311,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562609,
				tcgplayer: 603311,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
