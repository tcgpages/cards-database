import { Card } from "../../../interfaces"
import Set from "../HSP"

const card: Card = {
	set: Set,
	name: { ja: "エネルギーつけかえ" },
	illustrator: "Kent Kanetsuna",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のポケモンについている基本エネルギーを1個、自分の別のポケモンにつけ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 875523 },
		},
	],
	rarity: "None",
}

export default card
