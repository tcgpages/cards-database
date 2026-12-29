import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "エースバーンV",
		'zh-tw': "閃焰王牌V"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Fire"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "ブレイズキック",
			'zh-tw': "火焰踢"
		},

		effect: {
			ja: "このポケモンについている炎エネルギーを2個選び、トラッシュする。",
			'zh-tw': "選擇2個這隻寶可夢身上附加的【火】能量，將其丟棄。"
		},

		damage: 210,
		cost: ["Fire", "Fire", "Colorless"]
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
				cardmarket: 587783,
				tcgplayer: 595605,
			},
			languages: ["ja"],
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 595605 },
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [815]
}

export default card