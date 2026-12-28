import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ヒトモシ",
		'zh-tw': "燭光靈"
	},

	illustrator: "Nagomi Nijo",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: {
		ja: "吸い取る 命が 若ければ 若いほど 頭の 炎は 大きく 妖しく 燃え上がる。",
		'zh-tw': "吸取到的靈魂越年輕，頭上的燭光就會 燃燒得越旺越詭異。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ひをふく",
			'zh-tw': "吹火"
		},

		effect: {
			ja: "コインを1回投げオモテなら、10ダメージ追加。",
			'zh-tw': "擲1次硬幣若為正面，則增加10點傷害。"
		},

		damage: "10+",
		cost: ["Fire"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721027,
				tcgplayer: 588902,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [607]
}

export default card