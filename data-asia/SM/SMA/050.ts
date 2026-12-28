import { Card } from "../../../interfaces"
import Set from "../SMA"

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
				cardmarket: 565202,
				tcgplayer: 597607,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
