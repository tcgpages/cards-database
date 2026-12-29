import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラル ダルマッカ",
		'zh-tw': "伽勒爾 火紅不倒翁"
	},

	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: {
		ja: "体が 冷えるほど 元気。 吐息を 凍らせて つくった 雪玉を 投げ合って 遊ぶ。",
		'zh-tw': "身體越冷就越有活力。會把呼出來的氣凍起來做成雪球和夥伴互相扔著玩。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "とつげき",
			'zh-tw': "突擊"
		},

		effect: {
			ja: "コインを1回投げウラなら、このポケモンにも10ダメージ。",
			'zh-tw': "擲1次硬幣若為反面，則這隻寶可夢也受到10點傷害。"
		},

		damage: 20,
		cost: ["Water"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569434 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [554]
}

export default card