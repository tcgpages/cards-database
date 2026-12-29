import { Card } from "../../../interfaces"
import Set from "../SVF"

const card: Card = {
	set: Set,

	name: {
		ja: "森の封印石",
		'zh-tw': "森林封印石"
	},

	illustrator: "AYUMI ODASHIMA",
	category: "Trainer",

	effect: {
		ja: "このカードをつけている「ポケモンV」は、このVSTARパワーを使える。 【特性】スターアルケミー 自分の番に使える。自分の山札から好きなカードを1枚選び、手札に加える。そして山札を切る。［対戦中、自分はVSTARパワーを1回しか使えない。］",
		'zh-tw': "附有這張卡的「寶可夢【V】」可使用這個【VSTAR】力量。"
	},

	trainerType: "Tool",
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 723856,
				tcgplayer: 588973,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card