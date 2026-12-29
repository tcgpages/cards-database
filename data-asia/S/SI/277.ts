import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ズルッグ",
		'zh-tw': "滑滑小子"
	},

	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "かたいあたま",
			'zh-tw': "硬頭"
		},

		effect: {
			ja: "次の相手の番、このポケモンが受けるワザのダメージは「-10」される。",
			'zh-tw': "在下個對手的回合，這隻寶可夢受到招式的傷害「-10」點。"
		},

		damage: 10,
		cost: ["Darkness"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "丈夫な 皮で 身を 守る。 皮が 伸びきるとき 進化を 迎えると いわれる。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587987,
				tcgplayer: 595854,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595855 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [559]
}

export default card