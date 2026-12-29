import { Card } from "../../../interfaces"
import Set from "../SVF"

const card: Card = {
	set: Set,

	name: {
		ja: "セイボリー",
		'zh-tw': "賽寶利"
	},

	illustrator: "Ken Sugimori",
	category: "Trainer",

	effect: {
		ja: "自分の山札を3枚引く。その後、相手は相手自身のベンチポケモンが3匹になるまで、ポケモンをトラッシュする。",
		'zh-tw': "從自己的牌庫抽出3張卡。然後，對手將寶可夢丟棄直到對手自己的備戰寶可夢變為3隻為止。"
	},

	trainerType: "Supporter",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 723859,
				tcgplayer: 588952,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card