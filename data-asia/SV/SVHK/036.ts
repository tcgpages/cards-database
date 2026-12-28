import { Card } from "../../../interfaces"
import { localized as localSets } from "../SVHK"

const card: Card = {
	set: localSets.ja,
	name: { ja: "森の封印石" },
	illustrator: "AYUMI ODASHIMA",
	category: "Trainer",
	trainerType: "Tool",

	effect: {
		ja: "このカードをつけている「ポケモンV」は、このVSTARパワーを使える。 【特性】スターアルケミー 自分の番に使える。自分の山札から好きなカードを1枚選び、手札に加える。そして山札を切る。［対戦中、自分はVSTARパワーを1回しか使えない。］",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752287,
				tcgplayer: 588731,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
}

export default card
