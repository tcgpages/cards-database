import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "エンニュート",
		'zh-tw': "焰后蜥"
	},

	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: {
		ja: "毒ガスで クラクラにした 相手を 妖艶な 身のこなしで 誘惑し 忠実な しもべに してしまう。",
		'zh-tw': "會用妖豔的身姿誘惑被牠的毒瓦斯弄得頭昏眼花的對手， 使其變成自己忠實的僕人。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ガスでつつむ",
			'zh-tw': "瓦斯包圍"
		},

		damage: 40,
		cost: ["Darkness"]
	}, {
		name: {
			ja: "ひっぱたく",
			'zh-tw': "重摑"
		},

		damage: 70,
		cost: ["Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	evolveFrom: { ja: "ヤトウモリ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721133,
				tcgplayer: 588871,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [758]
}

export default card