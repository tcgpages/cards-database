import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "バルジーナ",
		'zh-tw': "禿鷹娜"
	},

	illustrator: "Narumi Sato",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ほねふうじ",
			'zh-tw': "骨之封鎖"
		},

		effect: {
			ja: "次の相手の番、このワザを受けたポケモンは、手札からポケモンを出して進化できない。",
			'zh-tw': "在下個對手的回合，無法從手牌使出寶可夢將受到這個招式的寶可夢進化。"
		},

		damage: 20,
		cost: ["Darkness"]
	}, {
		name: {
			ja: "ダークカッター",
			'zh-tw': "暗黑利刃"
		},

		damage: 70,
		cost: ["Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "拾った 骨で 身を 飾る。 まとう 骨の 形には 流行が あるらしい。" },
	evolveFrom: { ja: "バルチャイ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587993,
				tcgplayer: 595862,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [630]
}

export default card