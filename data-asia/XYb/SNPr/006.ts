import { Card } from "../../../interfaces"
import Set from "../SNPr"

const card: Card = {
	set: Set,
	name: { ja: "なかよしレスキュー" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "おたがいのプレイヤーは、それぞれ、自分のトラッシュからポケモンを1枚選び、相手に見せてから、手札に加える。（選ぶのは相手から行う。）" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563269,
				tcgplayer: 606556,
			},
		},
	],
	rarity: "None",
}

export default card
