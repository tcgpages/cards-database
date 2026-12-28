import { Card } from "../../../interfaces"
import Set from "../SMH"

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
				cardmarket: 564994,
				tcgplayer: 599332,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
