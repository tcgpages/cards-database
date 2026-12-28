import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "レジエレキ",
		'zh-tw': "雷吉艾勒奇"
	},

	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: {
		ja: "全身が 電気エネルギーを 作る 器官。 ガラル全土の 電気を 作りだすことができる。",
		'zh-tw': "全身都是能發電的器官。牠製造的電能可以滿足伽勒爾全域的電力需求。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "バチバチ",
			'zh-tw': "劈哩啪啦"
		},

		damage: 20,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "テラスパーク",
			'zh-tw': "兆級電光"
		},

		effect: {
			ja: "このポケモンについている雷エネルギーをすべてトラッシュし、相手のベンチポケモン2匹にも、それぞれ40ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "將這隻寶可夢身上附加的【雷】能量全部丟棄，對手的2隻備戰寶可夢也各受到40點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		damage: 120,
		cost: ["Lightning", "Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 569445 },
			languages: ["ja"],
		},
	],
	rarity: "Rare",
	dexId: [894]
}

export default card