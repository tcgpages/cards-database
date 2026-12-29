import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "エンテイV",
		'zh-tw': "炎帝V"
	},

	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 230,
	types: ["Fire"],
	stage: "Basic",
	suffix: "V",

	abilities: [{
		type: "Ability",

		name: {
			ja: "しゅんそく",
			'zh-tw': "瞬步"
		},

		effect: {
			ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。自分の山札を1枚引く。",
			'zh-tw': "若這隻寶可夢在戰鬥場上，則在自己的回合時可使用1次。從自己的牌庫抽出1張卡。"
		}
	}],

	attacks: [{
		name: {
			ja: "バーニングロンド",
			'zh-tw': "燃燒迴旋曲"
		},

		effect: {
			ja: "おたがいのベンチポケモンの数×20ダメージ追加。",
			'zh-tw': "增加雙方的備戰寶可夢的數量×20點傷害。"
		},

		damage: "20+",
		cost: ["Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587766,
				tcgplayer: 595586,
			},
			languages: ["ja"],
		},
		{
			type: "holo",
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [244]
}

export default card