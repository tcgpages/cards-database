import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ハガネール",
		'zh-tw': "大鋼蛇"
	},

	illustrator: "Ryuta Fuse",
	category: "Pokemon",
	hp: 190,
	types: ["Fighting"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "パワーレイジ",
			'zh-tw': "强力激怒"
		},

		effect: {
			ja: "このポケモンにのっているダメカンの数×20ダメージ。",
			'zh-tw': "造成這隻寶可夢身上放置的傷害指示物的數量×20點傷害。"
		},

		damage: "20×",
		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "じしん",
			'zh-tw': "地震"
		},

		effect: {
			ja: "自分のベンチポケモン全員にも、それぞれ30ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "自己的所有備戰寶可夢也各受到30點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		damage: 180,
		cost: ["Fighting", "Fighting", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 4,
	regulationMark: "E",
	description: { ja: "土と 一緒に 飲みこんだ 鉄分が 溜まっていって 体が 変化したとも 考えられる。" },
	evolveFrom: { ja: "イワーク" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587923,
				tcgplayer: 595778,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [208]
}

export default card