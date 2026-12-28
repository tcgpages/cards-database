import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ヨーテリー",
		'zh-tw': "小約克"
	},

	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: {
		ja: "並みの 子ども よりも ずっと 利口。 受けた 愛情も された 仕打ちも 忘れないのだ。",
		'zh-tw': "比一般的小孩子都還要聰明。對於自己得到的關愛， 或是受到的傷害牠都不會忘記。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "うしろげり",
			'zh-tw': "後踢"
		},

		damage: 20,
		cost: ["Colorless"]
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
				cardmarket: 721152,
				tcgplayer: 588914,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [506]
}

export default card