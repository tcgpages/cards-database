import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ザルード",
		'zh-tw': "薩戮德"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: {
		ja: "体に 生える ツルは ちぎれると 土の 栄養分となって 森の 植物たちを 育てるのだ。",
		'zh-tw': "生長在身上的藤蔓斷落後會化為土壤的養分， 孕育森林裡的各種植物。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "すいつくつる",
			'zh-tw': "吸附青藤"
		},

		effect: {
			ja: "このポケモンのHPを「30」回復する。",
			'zh-tw': "將這隻寶可夢恢復「30」HP。"
		},

		damage: 30,
		cost: ["Grass", "Colorless"]
	}, {
		name: {
			ja: "ジャングルボンバー",
			'zh-tw': "叢林轟炸"
		},

		damage: 110,
		cost: ["Grass", "Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587753,
				tcgplayer: 595569,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [893]
}

export default card