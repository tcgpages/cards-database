import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ルカリオ",
		'zh-tw': "路卡利歐"
	},

	illustrator: "Nurikabe",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: {
		ja: "波動を キャッチすることで 見えない 相手の 姿でも 見えると 言われている。",
		'zh-tw': "只要透過捕捉波導，據說就能夠看見原本 看不見身影的對手。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "アベンジナックル",
			'zh-tw': "復仇關節"
		},

		effect: {
			ja: "前の相手の番に、ワザのダメージで、自分の闘ポケモンがきぜつしていたなら、120ダメージ追加。",
			'zh-tw': "在上個對手的回合，若自己的【鬥】寶可夢因招式的傷害而【昏厥】了，則增加120點傷害。"
		},

		damage: "30+",
		cost: ["Fighting"]
	}, {
		name: {
			ja: "かそくづき",
			'zh-tw': "加速突刺"
		},

		effect: {
			ja: "次の自分の番、このポケモンは「かそくづき」が使えない。",
			'zh-tw': "在下個自己的回合，這隻寶可夢無法使用「加速突刺」。"
		},

		damage: 120,
		cost: ["Fighting", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	evolveFrom: { ja: "リオル" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721112,
				tcgplayer: 588834,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [448]
}

export default card