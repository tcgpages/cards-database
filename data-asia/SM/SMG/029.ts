import { Card } from "../../../interfaces"
import Set from "../SMG"

const card: Card = {
	set: Set,
	name: { ja: "コルニ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の山札から闘ポケモンとグッズをそれぞれ1枚ずつ選び、相手に見せてから、手札に加える。そして山札を切る。\n※2018年2月16日発売のデッキビルドBOX「ウルトラムーン」におきまして、本カード券面のイラストレーター名に誤りがございました。\nここに深くお詫び申し上げるとともに、訂正させていただきます。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565039 },
		},
	],
	rarity: "None",
}

export default card
