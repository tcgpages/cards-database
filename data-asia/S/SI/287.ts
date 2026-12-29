import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ギモー",
		'zh-tw': "詐唬魔"
	},

	illustrator: "Shiburingaru",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "けとばす",
			'zh-tw': "踢飛"
		},

		damage: 30,
		cost: ["Darkness"]
	}, {
		name: {
			ja: "つきさす",
			'zh-tw': "突刺"
		},

		damage: 50,
		cost: ["Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "F",
	description: { ja: "土下座して 謝る 振りをして 槍のように 尖った 後ろ髪で 突き刺してくる 戦法を 使う。" },
	evolveFrom: { ja: "ベロバー" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587997,
				tcgplayer: 595868,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595869 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [860]
}

export default card