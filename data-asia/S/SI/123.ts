import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "コオリッポ",
		'zh-tw': "冰砌鵝"
	},

	illustrator: "Mizue",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "スノーアイス",
			'zh-tw': "雪花冰"
		},

		damage: 20,
		cost: ["Water"]
	}, {
		name: {
			ja: "ブロックフェイス",
			'zh-tw': "冰塊頭"
		},

		effect: {
			ja: "次の相手の番、このポケモンはたねポケモンからワザのダメージを受けない。",
			'zh-tw': "在下個對手的回合，這隻寶可夢不會受到【基礎】寶可夢招式的傷害。"
		},

		damage: 70,
		cost: ["Water", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "暑さに 弱い 顔を いつも 氷で 冷やしている。 頭の 毛を 海に たらして 餌を釣る。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587833,
				tcgplayer: 595667,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595668 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [875]
}

export default card