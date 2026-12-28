import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "キルリア",
		'zh-tw': "奇魯莉安"
	},

	illustrator: "0313",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ミラージュステップ",
			'zh-tw': "幻想舞步"
		},

		effect: {
			ja: "自分の山札から「キルリア」を3枚まで選び、ベンチに出す。そして山札を切る。",
			'zh-tw': "從自己的牌庫選擇最多3張「奇魯莉安」卡，放置於備戰區。並且重洗牌庫。"
		},

		cost: ["Psychic"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "サイコパワーを 操り まわりの 空間を ねじ曲げる ことで 未来を 見通す ことが できる。" },
	evolveFrom: { ja: "ラルトス" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587886,
				tcgplayer: 595735,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [281]
}

export default card