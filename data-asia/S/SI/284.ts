import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ゴロンダ",
		'zh-tw': "流氓熊貓"
	},

	illustrator: "HYOGONOSUKE",
	category: "Pokemon",
	hp: 140,
	types: ["Darkness"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ノックハンマー",
			'zh-tw': "敲擊之錘"
		},

		effect: {
			ja: "相手の山札を上から1枚トラッシュする。",
			'zh-tw': "將對手的牌庫上方1張卡丟棄。"
		},

		damage: 90,
		cost: ["Darkness", "Darkness", "Colorless"]
	}, {
		name: {
			ja: "おどしとる",
			'zh-tw': "恐嚇掠奪"
		},

		effect: {
			ja: "相手の手札からオモテを見ないで1枚選び、トラッシュする。",
			'zh-tw': "在不看正面的情況下，選擇1張對手的手牌，將其丟棄。"
		},

		damage: 150,
		cost: ["Darkness", "Darkness", "Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 4,
	regulationMark: "E",
	description: { ja: "葉っぱで 相手の 動きを 読む。 大型 ダンプカーを 一撃で スクラップにする パンチを もつ。" },
	evolveFrom: { ja: "ヤンチャム" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587994,
				tcgplayer: 595863,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [675]
}

export default card