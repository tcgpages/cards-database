import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ウオチルドンV",
		'zh-tw': "鰓魚海獸V"
	},

	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 220,
	types: ["Water"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "げんしれいとう",
			'zh-tw': "原始冰凍"
		},

		effect: {
			ja: "次の相手の番、このワザを受けた「ポケモンV・GX」は、ワザが使えない。",
			'zh-tw': "在下個對手的回合，受到這個招式的「寶可夢【V】・【GX】」，無法使用招式。"
		},

		damage: 80,
		cost: ["Water", "Colorless", "Colorless"]
	}, {
		name: {
			ja: "ギガインパクト",
			'zh-tw': "終極衝擊"
		},

		effect: {
			ja: "次の自分の番、このポケモンはワザが使えない。",
			'zh-tw': "在下個自己的回合，這隻寶可夢無法使用招式。"
		},

		damage: 220,
		cost: ["Water", "Water", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587834,
				tcgplayer: 595669,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [883]
}

export default card