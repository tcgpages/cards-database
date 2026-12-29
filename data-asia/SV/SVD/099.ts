import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ホシガリス",
		'zh-tw': "貪心栗鼠"
	},

	illustrator: "Taiga Kayama",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: {
		ja: "ほっぺに 木の実を 蓄える。 木の実が なく 口寂しいときは 小石を ふくんで 耐えしのぐ。",
		'zh-tw': "會把樹果囤積在雙頰裡。沒有樹果而感到嘴裡空虛時， 會含著小石子來忍過去。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ぬすみぐい",
			'zh-tw': "偷吃"
		},

		effect: {
			ja: "相手の山札を上から1枚トラッシュする。",
			'zh-tw': "將對手的牌庫上方1張卡丟棄。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "ひっぱたく",
			'zh-tw': "重摑"
		},

		damage: 10,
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
				cardmarket: 721157,
				tcgplayer: 588917,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [819]
}

export default card