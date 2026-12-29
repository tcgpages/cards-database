import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "パラレルシティ" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Stadium",

	effect: {
		ja: "このカードは、上下の向きを選んでから場に出す。こちら側のプレイヤーがベンチに出せるポケモンの数は、3匹になる。（このカードが場に出たとき、ベンチに4匹以上いる場合は、こちら側のプレイヤーが、ベンチが3匹になるまでポケモンをトラッシュする。）\nこのカードは、上下の向きを選んでから場に出す。こちら側のプレイヤーの場の、草炎水ポケモンが使うワザのダメージは、すべて「-20」される。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563376,
				tcgplayer: 604034,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563376 },
		},
	],
	rarity: "Uncommon",
}

export default card
