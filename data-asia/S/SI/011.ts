import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ノクタス",
		'zh-tw': "夢歌仙人掌"
	},

	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ひっぱる",
			'zh-tw': "拉扯"
		},

		effect: {
			ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。",
			'zh-tw': "選擇1隻對手的備戰寶可夢，與戰鬥寶可夢互換。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "いがいがパンチ",
			'zh-tw': "傲傲拳"
		},

		effect: {
			ja: "このポケモンに悪エネルギーがついているなら、70ダメージ追加。",
			'zh-tw': "若這隻寶可夢身上附有【惡】能量，則增加70點傷害。"
		},

		damage: "60+",
		cost: ["Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "砂漠の 旅人の 後ろを 集団で つきまとい 疲れて 動けなく なるのを 待つのだ。" },
	evolveFrom: { ja: "サボネア" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587721,
				tcgplayer: 595536,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [332]
}

export default card