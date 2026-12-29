import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "メガターボ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュから基本エネルギーを1枚選び、自分のM進化ポケモンにつける。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563680,
				tcgplayer: 603846,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563680,
				tcgplayer: 603846,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
