import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "アップリューV",
		'zh-tw': "蘋裹龍V"
	},

	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 190,
	types: ["Grass"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "すっぱいだえき",
			'zh-tw': "酸酸唾液"
		},

		effect: {
			ja: "次の相手の番、このワザを受けたポケモンは、ワザを使うためのエネルギーが、無エネルギー2個ぶん多くなる。",
			'zh-tw': "在下個對手的回合，受到這個招式的寶可夢使用招式所需的能量增加2個【無】能量。"
		},

		damage: 20,
		cost: ["Grass"]
	}, {
		name: {
			ja: "つばさでうつ",
			'zh-tw': "翅膀攻擊"
		},

		damage: 120,
		cost: ["Grass", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587751,
				tcgplayer: 595567,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [841]
}

export default card