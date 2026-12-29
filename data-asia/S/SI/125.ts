import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "はくばバドレックスV",
		'zh-tw': "白馬蕾冠王V"
	},

	illustrator: "D.A.G Inc.",
	category: "Pokemon",
	hp: 210,
	types: ["Water"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "つきさす",
			'zh-tw': "突刺"
		},

		damage: 40,
		cost: ["Water"]
	}, {
		name: {
			ja: "ブリザードランス",
			'zh-tw': "雪矛"
		},

		effect: {
			ja: "このポケモンについているエネルギーを2個選び、トラッシュする。",
			'zh-tw': "選擇2個這隻寶可夢身上附加的能量，將其丟棄。"
		},

		damage: 200,
		cost: ["Water", "Water", "Colorless"]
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
			thirdParty: {
				cardmarket: 587835,
				tcgplayer: 595670,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [898]
}

export default card