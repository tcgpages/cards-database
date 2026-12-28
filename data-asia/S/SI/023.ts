import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "イシズマイ",
		'zh-tw': "石居蟹"
	},

	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ぶつかる",
			'zh-tw': "衝撞"
		},

		damage: 10,
		cost: ["Grass"]
	}, {
		name: {
			ja: "するどいツメ",
			'zh-tw': "銳利之爪"
		},

		effect: {
			ja: "コインを1回投げオモテなら、30ダメージ追加。",
			'zh-tw': "擲1次硬幣若為正面，則增加30點傷害。"
		},

		damage: "10+",
		cost: ["Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "家に ちょうどいい 小石が 見つからないと カバルドンの 穴に 棲んでしまうことも。" },
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 587733 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [557]
}

export default card