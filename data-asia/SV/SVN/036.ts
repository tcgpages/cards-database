import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "フトゥー博士のシナリオ" },
	illustrator: "hncl",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の場のポケモンを1匹選び、手札にもどす。（ポケモン以外のカードは、すべてトラッシュする。）" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 807578,
				tcgplayer: 676147,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
