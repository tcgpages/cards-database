import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "コロモリ",
		'zh-tw': "滾滾蝙蝠"
	},

	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "もってくる",
			'zh-tw': "呼喚"
		},

		effect: {
			ja: "自分の山札を1枚引く。",
			'zh-tw': "從自己的牌庫抽出1張卡。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "かじる",
			'zh-tw': "咬"
		},

		damage: 10,
		cost: ["Psychic"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "超音波を 放ちながら フラフラと 飛びまわり エサの 虫ポケモンを 探している。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587893,
				tcgplayer: 595742,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [527]
}

export default card