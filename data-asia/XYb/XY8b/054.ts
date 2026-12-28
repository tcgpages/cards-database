import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ヘビーボール" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札から、にげるために必要なエネルギーの数が「3」以上のポケモンを1枚選び、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563437,
				tcgplayer: 604080,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563437 },
		},
	],
	rarity: "Uncommon",
}

export default card
