import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "ワープポイント" },
	illustrator: "Keiji Kinebuchi",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "相手のバトルポケモン1匹を相手のベンチポケモンと入れ替え、自分のバトルポケモン1匹を自分のベンチポケモンと入れ替える。入れ替えるときは、それぞれのプレイヤーが、自分のポケモンを選ぶ。\n（ベンチポケモンがいないプレイヤーは、入れ替えをしない。）",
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
