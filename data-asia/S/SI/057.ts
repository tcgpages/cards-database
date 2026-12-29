import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "バシャーモV",
		'zh-tw': "火焰雞V"
	},

	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 210,
	types: ["Fire"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "とびひざげり",
			'zh-tw': "飛膝踢"
		},

		damage: 50,
		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "ほのおのうず",
			'zh-tw': "火焰旋渦"
		},

		effect: {
			ja: "このポケモンについているエネルギーを2個選び、トラッシュする。",
			'zh-tw': "選擇2個這隻寶可夢身上附加的能量，將其丟棄。"
		},

		damage: 210,
		cost: ["Fire", "Fire", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587767,
				tcgplayer: 595587,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [257]
}

export default card