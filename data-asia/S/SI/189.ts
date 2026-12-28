import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ニャスパー",
		'zh-tw': "妙喵"
	},

	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ねんじる",
			'zh-tw': "祈求"
		},

		effect: {
			ja: "コインを1回投げオモテなら、20ダメージ追加。",
			'zh-tw': "擲1次硬幣若為正面，則增加20點傷害。"
		},

		damage: "20+",
		cost: ["Psychic", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "プロレスラーを 吹きとばす ほどの サイコパワーを 内に 秘めているが コントロールできずに 困っている。" },
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 587899 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [677]
}

export default card