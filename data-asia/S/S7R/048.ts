import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "ジガルデ",
		'zh-tw': "基格爾德"
	},

	illustrator: "otumami",
	category: "Pokemon",
	hp: 130,
	types: ["Dragon"],

	description: {
		ja: "生態系を 脅かす ものと 戦うとき 更に 強力な 姿に 変化すると いわれる。",
		'zh-tw': "據說當牠與威脅到生態系統的對手戰鬥時，會變化成更強大的樣子。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "かみつく",
			'zh-tw': "咬住"
		},

		damage: 30,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "さばきのうねり",
			'zh-tw': "制裁潮漩"
		},

		effect: {
			ja: "相手のポケモン1匹に、相手がすでにとったサイドの枚数×40ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的1隻寶可夢受到對手已經獲得的獎賞卡的張數×40點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		cost: ["Grass", "Fighting", "Colorless"]
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 569460 },
			languages: ["ja"],
		},
	],
	rarity: "Rare",
	dexId: [718]
}

export default card