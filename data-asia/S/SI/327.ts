import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "レジドラゴ",
		'zh-tw': "雷吉鐸拉戈"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 130,
	types: ["Dragon"],

	description: {
		ja: "全身が ドラゴンエネルギーの 結晶。 すべての ドラゴン ポケモンの 力を 持つらしい。",
		'zh-tw': "全身是由龍之能量的結晶打造而成。據說牠擁有 所有的龍寶可夢的力量。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ぶちかます",
			'zh-tw': "頭突"
		},

		damage: 30,
		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "ドラゴンエナジー",
			'zh-tw': "巨龍威能"
		},

		effect: {
			ja: "このポケモンにのっているダメカンの数×20ダメージぶん、このワザのダメージは小さくなる。",
			'zh-tw': "減少這隻寶可夢身上放置的傷害指示物的數量×20點傷害。"
		},

		damage: "240-",
		cost: ["Grass", "Grass", "Fire"]
	}],

	retreat: 3,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588037,
				tcgplayer: 595916,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [895]
}

export default card