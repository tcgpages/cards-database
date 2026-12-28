import { Card } from "../../../interfaces"
import Set from "../SVB"

const card: Card = {
	set: Set,

	name: {
		ja: "モココ",
		'zh-tw': "茸茸羊"
	},

	illustrator: "OKACHEKE",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],
	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "エレキダイナモ",
			'zh-tw': "電氣發電機"
		},

		effect: {
			ja: "自分の番に1回使える。自分のトラッシュから雷エネルギーを1枚選び、ベンチポケモンにつける。",
			'zh-tw': "在自己的回合時，可使用1次。從自己的棄牌區選擇1張【雷】能量卡，附於備戰寶可夢身上。"
		}
	}],

	attacks: [{
		name: {
			ja: "エレキボール",
			'zh-tw': "電球"
		},

		damage: 50,
		cost: ["Lightning", "Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "ふかふかの 毛に 電気を ためこむ。 蓄えすぎて ところどころ つるつるに 禿げあがって しまった。" },
	evolveFrom: { ja: "メリープ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 692808,
				tcgplayer: 588656,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [180]
}

export default card