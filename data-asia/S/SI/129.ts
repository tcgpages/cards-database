import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ピカチュウV",
		'zh-tw': "皮卡丘V"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 190,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "ライトニングボム",
			'zh-tw': "雷電炸彈"
		},

		effect: {
			ja: "のぞむなら、このポケモンについている雷エネルギーを、すべてトラッシュする。その場合、120ダメージ追加。",
			'zh-tw': "若希望，將這隻寶可夢身上附加的【雷】能量全部丟棄。這個情況下，增加120點傷害。"
		},

		damage: "100+",
		cost: ["Lightning", "Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587839,
				tcgplayer: 595676,
			},
			languages: ["ja"],
		},
		{
			type: "holo",
			foil: "mirror",
			thirdParty: { tcgplayer: 595676 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [25]
}

export default card