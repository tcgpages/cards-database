import { Card } from "../../../interfaces"
import Set from "../MA"

const card: Card = {
	set: Set,
	name: { ja: "エネルギーつけかえ" },
	illustrator: "Studio Bora Inc.",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の場のポケモンについている基本エネルギーを1個選び、自分の別のポケモンにつけ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 737249 },
		},
	],
	regulationMark: "I",
	rarity: "None",
}

export default card
