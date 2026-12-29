import { Card } from "../../../interfaces"
import Set from "../SC2"

const card: Card = {
	set: Set,
	name: { ja: "リセットスタンプ" },
	illustrator: "sadaji",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "相手は相手自身の手札をすべて山札にもどして切る。その後、相手は相手自身のサイドの残り枚数ぶん、山札を引く。" },

	variants: [{ type: "normal" }],
	regulationMark: "C",
	rarity: "None",
}

export default card
