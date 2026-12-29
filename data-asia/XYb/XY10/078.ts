import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "カオスタワー" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Stadium",

	effect: {
		ja: "このカードは、上下の向きを選んでから場に出す。こちら側のプレイヤーの場にいるポケモンはどくとこんらんにならない。（受けているどくとこんらんは、すべて回復する。）\nこのカードは、上下の向きを選んでから場に出す。こちら側のプレイヤーの場にいるポケモンはねむりとマヒにならない。（受けているねむりとマヒは、すべて回復する。）",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563020,
				tcgplayer: 602962,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563020 },
		},
	],
	rarity: "Uncommon",
}

export default card
