import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "キテルグマ",
		'zh-tw': "穿著熊"
	},

	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ぐるぐるパンチ",
			'zh-tw': "轉轉拳"
		},

		effect: {
			ja: "相手のバトルポケモンをこんらんにする。",
			'zh-tw': "將對手的戰鬥寶可夢【混亂】。"
		},

		damage: 40,
		cost: ["Fighting", "Colorless"]
	}, {
		name: {
			ja: "かいりき",
			'zh-tw': "怪力"
		},

		damage: 130,
		cost: ["Fighting", "Fighting", "Colorless"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	description: { ja: "格闘家 顔負けの 技で 仕留めた 獲物を 両脇に 抱えて すみかへ 持ち帰る。" },
	evolveFrom: { ja: "ヌイコグマ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587947,
				tcgplayer: 595804,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [760]
}

export default card