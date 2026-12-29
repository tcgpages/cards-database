import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "キャンプファイヤー" },
	illustrator: "Hitoshi Ariga",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "このカードは、自分の手札から炎エネルギーを1枚トラッシュしなければ使えない。\n自分の山札を上から7枚見て、その中からカードを2枚まで選び、手札に加える。残りのカードは山札にもどして切る。",
	},

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 681850,
				tcgplayer: 594014,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
}

export default card
