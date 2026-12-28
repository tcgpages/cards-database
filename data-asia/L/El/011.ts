import { Card } from "../../../interfaces"
import Set from "../El"

const card: Card = {
	set: Set,
	name: { ja: "インタビュアーの質問" },
	illustrator: "Kouki Saitou",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の山札を上から8枚見て、その中のエネルギーを好きなだけ選び、相手に見せてから、手札に加える。残りのカードは山札にもどし、山札を切る。\nサポーターは、自分の番に1枚だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669149 },
		},
	],
	rarity: "None",
}

export default card
