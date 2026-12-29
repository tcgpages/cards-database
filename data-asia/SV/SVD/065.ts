import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ノノクラゲ",
		'zh-tw': "原野水母"
	},

	illustrator: "Oswaldo KATO",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: {
		ja: "じめじめした 森の中で 暮らす。 剥がれ落ちた 体の ヒラヒラは 歯ごたえがあって とても 美味しい。",
		'zh-tw': "棲息在潮濕的森林裡。從身體上剝落的薄片 富有嚼勁，極為美味。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "けとばす",
			'zh-tw': "踢飛"
		},

		damage: 10,
		cost: ["Fighting"]
	}, {
		name: {
			ja: "どろかけ",
			'zh-tw': "擲泥"
		},

		damage: 20,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721117,
				tcgplayer: 588930,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [948]
}

export default card