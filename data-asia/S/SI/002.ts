import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "キャタピー",
		'zh-tw': "綠毛蟲"
	},

	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "むれる",
			'zh-tw': "群聚"
		},

		effect: {
			ja: "自分の山札から「キャタピー」を1枚選び、ベンチに出す。そして山札を切る。",
			'zh-tw': "從自己的牌庫選擇1張「綠毛蟲」卡，放置於備戰區。並且重洗牌庫。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "むしくい",
			'zh-tw': "蟲咬"
		},

		damage: 10,
		cost: ["Grass"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "脚は 短いが 吸盤に なっているので 坂でも 壁でも くたびれることなく 進んでいく。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587712,
				tcgplayer: 595524,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [10]
}

export default card