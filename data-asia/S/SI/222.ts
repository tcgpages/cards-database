import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ナックラー",
		'zh-tw': "大顎蟻"
	},

	illustrator: "zig",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],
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
		cost: ["Fighting"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "F",
	description: { ja: "砂漠に つくられた 巣穴は すり鉢の 形を しているので 落ちてしまうと 脱出不可能。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587932,
				tcgplayer: 595788,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [328]
}

export default card