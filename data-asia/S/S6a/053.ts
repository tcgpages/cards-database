import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "ギモー",
		'zh-tw': "詐唬魔"
	},

	illustrator: "tetsuya koizumi",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: {
		ja: "悪知恵を 使って 夜の 森に 誘い込もうとする。 農作物を 育てる 力を もつらしい。",
		'zh-tw': "喜歡動歪腦筋，把人們引誘到深夜的森林中。似乎擁有培育農作物的能力。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "かみつく",
			'zh-tw': "咬住"
		},

		damage: 20,
		cost: ["Darkness"]
	}, {
		name: {
			ja: "はかいのいちげき",
			'zh-tw': "破壞一擊"
		},

		effect: {
			ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。",
			'zh-tw': "擲1次硬幣若為正面，則選擇1個對手的戰鬥寶可夢身上附加的能量，將其丟棄。"
		},

		damage: 40,
		cost: ["Darkness", "Darkness"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	evolveFrom: { ja: "ベロバー" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570516 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [860]
}

export default card