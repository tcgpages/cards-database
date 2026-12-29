import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ココロモリ",
		'zh-tw': "心蝙蝠"
	},

	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "シンクロウーハー",
			'zh-tw': "同步低吼"
		},

		effect: {
			ja: "自分の手札と相手の手札が同じ枚数なら、80ダメージ追加。",
			'zh-tw': "若自己的手牌的張數與對手的手牌的張數相同，則增加80點傷害。"
		},

		damage: "30+",
		cost: ["Psychic"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "鼻の 形が おめでたいと 幸福を 呼ぶ シンボルとして 祭る 地域も あるという。" },
	evolveFrom: { ja: "コロモリ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587894,
				tcgplayer: 595743,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [528]
}

export default card