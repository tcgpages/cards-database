import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ロトム図鑑" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のサイドを数えたあと、すべて山札にもどして切る。その後、山札の上から、もどした枚数ぶんのカードを、サイドとして置く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598226,
				cardmarket: 469264,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
}

export default card
