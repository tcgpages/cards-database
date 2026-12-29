import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ヒポポタス",
		'zh-tw': "沙河馬"
	},

	illustrator: "Yuya Oka",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "たいあたり",
			'zh-tw': "撞擊"
		},

		damage: 30,
		cost: ["Fighting", "Colorless"]
	}, {
		name: {
			ja: "マッドショット",
			'zh-tw': "泥巴射擊"
		},

		damage: 50,
		cost: ["Fighting", "Fighting", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 4,
	regulationMark: "E",
	description: { ja: "おもに 昼間に 活動する。 砂漠の夜は 冷えるので 砂の 奥深くに 潜って 眠る。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587936,
				tcgplayer: 595792,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [449]
}

export default card