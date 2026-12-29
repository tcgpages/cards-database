import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ミニリュウ",
		'zh-tw': "迷你龍"
	},

	illustrator: "satoma",
	category: "Pokemon",
	hp: 70,
	types: ["Dragon"],

	description: {
		ja: "激しく 流れ落ちる 滝に 守られながら 脱皮を 繰り返し どんどん 大きくなる。",
		'zh-tw': "會在直瀉而下的瀑布保護下反覆蛻皮， 使身體變得越來越大。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "しっぽのムチ",
			'zh-tw': "尾鞭"
		},

		damage: 20,
		cost: ["Colorless"]
	}],

	retreat: 1,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721146,
				tcgplayer: 588911,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [147]
}

export default card