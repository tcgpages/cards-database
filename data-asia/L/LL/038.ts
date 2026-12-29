import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "ロストリムーバー" },
	illustrator: "Wataru Kawahara",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "相手のポケモンについている特殊エネルギーを1個、ロストゾーンにおく。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668972,
				tcgplayer: 608657,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
