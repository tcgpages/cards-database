import { Card } from "../../../interfaces"
import { localized as localSets } from "../SVHM"

const card: Card = {
	set: localSets.ja,
	name: { ja: "フトゥー博士のシナリオ" },
	illustrator: "hncl",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の場のポケモンを1匹選び、手札にもどす。（ポケモン以外のカードは、すべてトラッシュする。）" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752362,
				tcgplayer: 588790,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
