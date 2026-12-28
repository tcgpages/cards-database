import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "コイル",
		'zh-tw': "小磁怪"
	},

	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: {
		ja: "左右にある ユニットから だす 電磁波で 重力を さえぎって 空に 浮かぶのだ。",
		'zh-tw': "從左右兩邊的組件發出的電磁波能阻礙重力， 使牠浮在空中。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ぶつかる",
			'zh-tw': "衝撞"
		},

		damage: 10,
		cost: ["Lightning"]
	}, {
		name: {
			ja: "スピードボール",
			'zh-tw': "高速球"
		},

		damage: 20,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721048,
				tcgplayer: 588922,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [81]
}

export default card