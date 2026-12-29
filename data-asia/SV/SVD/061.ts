import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "モグリュー",
		'zh-tw': "螺釘地鼠"
	},

	illustrator: "sowsow",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: {
		ja: "ツメで 地中を 掘り進むので 育てた 野菜が 傷むと 農業関係者は 嫌う。",
		'zh-tw': "會用爪子在地底挖掘前進。一些農民因為擔心牠會 因此糟蹋蔬菜而討厭牠。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "つきあげる",
			'zh-tw': "上衝"
		},

		effect: {
			ja: "コインを1回投げオモテなら、10ダメージ追加。",
			'zh-tw': "擲1次硬幣若為正面，則增加10點傷害。"
		},

		damage: "10+",
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721113,
				tcgplayer: 588929,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [529]
}

export default card