import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "エンニュート",
		'zh-tw': "焰后蜥"
	},

	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "まどわす",
			'zh-tw': "蠱惑"
		},

		effect: {
			ja: "相手のバトルポケモンをこんらんにする。",
			'zh-tw': "將對手的戰鬥寶可夢【混亂】。"
		},

		cost: ["Fire"]
	}, {
		name: {
			ja: "なぶりやき",
			'zh-tw': "燒壞"
		},

		effect: {
			ja: "相手のバトルポケモンが受けている特殊状態の数×90ダメージ。",
			'zh-tw': "造成對手的戰鬥寶可夢處於特殊狀態的數量×90點傷害。"
		},

		damage: "90×",
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "エンニュート同士の 争いは 引き連れている オスの ヤトウモリの 数で 勝敗が 決まるらしい。" },
	evolveFrom: { ja: "ヤトウモリ" },
	variants: [
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 587779,
				tcgplayer: 595601,
			},
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [758]
}

export default card