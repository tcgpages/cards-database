import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "夜のポケモンセンター" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "自分のポケモンを1匹選び、コインを2回投げる。\n2回ともオモテなら、そのポケモンのダメージカウンターをすべてとる。\n2回ともウラなら、そのポケモンのエネルギーをすべてトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
}

export default card
