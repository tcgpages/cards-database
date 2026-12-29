import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ドリュウズ",
		'zh-tw': "龍頭地鼠"
	},

	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],

	description: {
		ja: "別名 ドリルキング。 地中を 掘り進む 速度は 時速１５０キロに 達する。",
		'zh-tw': "別名鑽頭王。在地底下挖掘前進的速度 高達每小時１５０公里。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "つきさす",
			'zh-tw': "突刺"
		},

		damage: 60,
		cost: ["Metal"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "G",
	evolveFrom: { ja: "モグリュー" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721140,
				tcgplayer: 588934,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [530]
}

export default card