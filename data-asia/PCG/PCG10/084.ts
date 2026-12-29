import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "エネルギーリムーブ" },
	illustrator: "Keiji Kinebuchi",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、相手のポケモンのエネルギーを1個選び、トラッシュする。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{
			type: "normal",
			subtype: "unlimited",
		},
	],
	rarity: "Uncommon",
}

export default card
