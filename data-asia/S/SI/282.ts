import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "バルチャイ",
		'zh-tw': "禿鷹丫頭"
	},

	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "するどいはね",
			'zh-tw': "銳利羽"
		},

		damage: 10,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "エアスラッシュ",
			'zh-tw': "空氣斬"
		},

		effect: {
			ja: "このポケモンについているエネルギーを1個選び、トラッシュする。",
			'zh-tw': "選擇1個這隻寶可夢身上附加的能量，將其丟棄。"
		},

		damage: 30,
		cost: ["Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "すぐに 大きく 育つので お尻の 骸骨は 巣の 中で お下がりとして 使いまわされる。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587992,
				tcgplayer: 595861,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [629]
}

export default card