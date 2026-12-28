import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ハラバリー",
		'zh-tw': "電肚蛙"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 130,
	types: ["Lightning"],

	description: {
		ja: "ブヨンブヨンの 体を 伸び縮み させると お腹の へそダイナモが 大電力を 発生させる。",
		'zh-tw': "只要伸縮肥嘟嘟的身體，就能讓肚子上的發電臍 產生大量的電氣。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "エレキバレット",
			'zh-tw': "電氣子彈"
		},

		effect: {
			ja: "相手のベンチポケモン1匹にも、30ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的1隻備戰寶可夢也受到30點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		damage: 70,
		cost: ["Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	evolveFrom: { ja: "ズピカ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721056,
				tcgplayer: 588926,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [939]
}

export default card