import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "エネルギーつけかえ" },
	illustrator: "Ken Ikuji",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のポケモンの基本エネルギーを1個選び、自分の別のポケモンにつけ替える。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765758 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765758 },
		},
	],
	rarity: "Uncommon",
}

export default card
