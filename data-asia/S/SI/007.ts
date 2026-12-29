import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ヘラクロス",
		'zh-tw': "赫拉克羅斯"
	},

	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "つのでつく",
			'zh-tw': "角撞"
		},

		damage: 20,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "いっぽんなげ",
			'zh-tw': "一力上投"
		},

		effect: {
			ja: "コインを2回投げ、すべてオモテなら、160ダメージ追加。",
			'zh-tw': "擲2次硬幣，若全部為正面，則增加160點傷害。"
		},

		damage: "40+",
		cost: ["Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "甘いミツを 求め 森の 中を 探しまわる。 怪力は 自慢だが 飛ぶのは あまり 得意では ない。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587717,
				tcgplayer: 595531,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595532 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [214]
}

export default card