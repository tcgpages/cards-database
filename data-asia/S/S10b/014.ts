import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "バクーダ",
		'zh-tw': "噴火駝"
	},

	illustrator: "yuu",
	category: "Pokemon",
	hp: 140,
	types: ["Fire"],

	description: {
		ja: "怒ると 灼熱の マグマを 背中の コブから 噴き上げる。 火山の 火口に 住処が ある。",
		'zh-tw': "發怒時會從背上的駝峰裡噴出灼熱的熔岩。在火山口有牠的住所。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ばくれつだん",
			'zh-tw': "爆裂彈"
		},

		effect: {
			ja: "相手のポケモン2匹に、それぞれ50ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的2隻寶可夢各受到50點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		cost: ["Fire", "Colorless"]
	}, {
		name: {
			ja: "ヒートブラスト",
			'zh-tw': "高溫爆破"
		},

		damage: 120,
		cost: ["Fire", "Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 4,
	regulationMark: "F",
	evolveFrom: { ja: "ドンメル" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576673 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [323]
}

export default card