import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ルガルガンV",
		'zh-tw': "鬃岩狼人V"
	},

	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 200,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "いわおとし",
			'zh-tw': "落石"
		},

		damage: 40,
		cost: ["Fighting"]
	}, {
		name: {
			ja: "クラッシュファング",
			'zh-tw': "粉碎獠牙"
		},

		effect: {
			ja: "次の自分の番、このポケモンはワザが使えない。",
			'zh-tw': "在下個自己的回合，這隻寶可夢無法使用招式。"
		},

		damage: 200,
		cost: ["Fighting", "Fighting", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587944,
				tcgplayer: 595801,
			},
			languages: ["ja"],
		},
		{
			type: "holo",
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [745]
}

export default card