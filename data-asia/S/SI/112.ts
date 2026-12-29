import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ケケンカニV",
		'zh-tw': "好勝毛蟹V"
	},

	illustrator: "MUGENUP",
	category: "Pokemon",
	hp: 220,
	types: ["Water"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "なだれおこし",
			'zh-tw': "起崩"
		},

		effect: {
			ja: "相手の山札を上から2枚トラッシュする。",
			'zh-tw': "將對手的牌庫上方2張卡丟棄。"
		},

		cost: ["Water"]
	}, {
		name: {
			ja: "デストロイヤーパンチ",
			'zh-tw': "破壞者之拳"
		},

		effect: {
			ja: "相手のバトルポケモンにのっているダメカンの数×60ダメージ追加。",
			'zh-tw': "增加對手的戰鬥寶可夢身上放置的傷害指示物的數量×60點傷害。"
		},

		damage: "90+",
		cost: ["Water", "Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 4,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587822,
				tcgplayer: 595653,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [740]
}

export default card