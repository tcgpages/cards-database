import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "ワタシラガ",
		'zh-tw': "白蓬蓬"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: {
		ja: "頭の 綿毛で つくった 糸は 光沢があり とても 美しい。 ガラル地方の 名産品。",
		'zh-tw': "用牠頭上的棉絮製成的線有著十分美麗動人的光澤，是伽勒爾地區的名產。"
	},

	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "わたはこび",
			'zh-tw': "棉之搬運"
		},

		effect: {
			ja: "自分の番に1回使える。自分の山札から基本エネルギーを2枚まで選び、相手に見せて、手札に加える。そして山札を切る。",
			'zh-tw': "在自己的回合時，可使用1次。從自己的牌庫選擇最多2張基本能量卡，在給對手看過後加入手牌。並且重洗牌庫。"
		}
	}],

	attacks: [{
		name: {
			ja: "コットンガード",
			'zh-tw': "棉花防守"
		},

		effect: {
			ja: "次の相手の番、このポケモンが受けるワザのダメージは「-30」される。",
			'zh-tw': "在下個對手的回合，這隻寶可夢受到招式的傷害「-30」點。"
		},

		damage: 30,
		cost: ["Grass"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	evolveFrom: { ja: "ヒメンカ" },
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570473 },
			languages: ["ja"],
		},
	],
	rarity: "Rare",
	dexId: [830]
}

export default card