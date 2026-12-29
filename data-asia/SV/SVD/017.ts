import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "シャンデラ",
		'zh-tw': "水晶燈火靈"
	},

	illustrator: "Haru Akasaka",
	category: "Pokemon",
	hp: 150,
	types: ["Fire"],

	description: {
		ja: "シャンデラを 灯りの かわりに していた 屋敷では 葬式が 絶えることが なかった という。",
		'zh-tw': "據說在用水晶燈火靈來充當照明設備的房子裡， 喪事會接連不斷。"
	},

	stage: "Stage2",

	attacks: [{
		name: {
			ja: "れんさねんしょう",
			'zh-tw': "連鎖燃燒"
		},

		effect: {
			ja: "相手のバトルポケモンについているエネルギーの数×50ダメージ追加。",
			'zh-tw': "增加對手的戰鬥寶可夢身上附加的能量的數量×50點傷害。"
		},

		damage: "10+",
		cost: ["Fire"]
	}, {
		name: {
			ja: "ヒートブラスト",
			'zh-tw': "高溫爆破"
		},

		damage: 150,
		cost: ["Fire", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	evolveFrom: { ja: "ランプラー" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721029,
				tcgplayer: 588904,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [609]
}

export default card