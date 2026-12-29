import { Card } from "../../../interfaces"
import Set from "../SMI"

const card: Card = {
	set: Set,
	name: { ja: "カキ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "このカードを使ったら、自分の番は終わる。\n自分の山札にある炎エネルギーを4枚まで、自分のポケモン1匹につける。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564870,
				tcgplayer: 596700,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
