import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ゲンガーV",
		'zh-tw': "耿鬼V"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "くろいまどろみ",
			'zh-tw': "黑色微寐"
		},

		effect: {
			ja: "相手のバトルポケモンをねむりにする。",
			'zh-tw': "將對手的戰鬥寶可夢【睡眠】。"
		},

		damage: 40,
		cost: ["Darkness", "Darkness"]
	}, {
		name: {
			ja: "ペインバースト",
			'zh-tw': "傷痛暴破"
		},

		effect: {
			ja: "このポケモンに、ダメカンを3個のせる。",
			'zh-tw': "在這隻寶可夢身上放置3個傷害指示物。"
		},

		damage: 190,
		cost: ["Darkness", "Darkness", "Darkness"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587963,
				tcgplayer: 595822,
			},
			languages: ["ja"],
		},
		{
			type: "holo",
			foil: "mirror",
			thirdParty: { tcgplayer: 595822 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [94]
}

export default card