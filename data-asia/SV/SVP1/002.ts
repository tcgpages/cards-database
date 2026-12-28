import { Card } from "../../../interfaces"
import Set from "../SVP1"

const card: Card = {
	set: Set,

	name: {
		ja: "リククラゲex",
		'zh-tw': "陸地水母ex"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 270,
	types: ["Grass"],
	stage: "Stage1",
	suffix: "EX",

	abilities: [{
		type: "Ability",

		name: {
			ja: "まもりのきんし",
			'zh-tw': "守護菌絲"
		},

		effect: {
			ja: "このポケモンがいるかぎり、エネルギーがついている自分のポケモン全員は、相手のポケモンが使うワザの効果を受けない。（すでに受けている効果は、なくならない。）",
			'zh-tw': "只要這隻寶可夢在場上，自己的所有身上附有能量卡的寶可夢，不會受到對手的寶可夢使用招式的效果的影響。（已經受到的效果不會消除。）"
		}
	}],

	attacks: [{
		name: {
			ja: "コロニーラッシュ",
			'zh-tw': "菌落猛攻"
		},

		effect: {
			ja: "自分のベンチの草エネルギーがついているポケモンの数×40ダメージ追加。",
			'zh-tw': "增加自己的備戰區身上附有【草】能量卡的寶可夢的數量×40點傷害。"
		},

		damage: "80+",
		cost: ["Grass", "Grass"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	evolveFrom: { ja: "ノノクラゲ" },
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 708463,
				tcgplayer: 588691,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [949]
}

export default card