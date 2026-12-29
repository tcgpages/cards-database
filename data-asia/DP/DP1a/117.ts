import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "スピードスタジアム" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーは、それぞれ、自分の番ごとに1回、ウラが出るまでコインを投げ続けてよい。その場合、オモテの数ぶんのカードを、自分の山札から引く。" },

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
