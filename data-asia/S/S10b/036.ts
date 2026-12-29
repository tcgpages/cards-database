import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "イワーク",
		'zh-tw': "大岩蛇"
	},

	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: {
		ja: "地中を 掘り進みながら いろんな 硬いものを 取り込み 頑丈な 体をつくる。",
		'zh-tw': "會一邊在地底挖掘前進，一邊吸收各種堅硬的物體，藉此讓身體變得更加結實。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "がんせきふうじ",
			'zh-tw': "岩石封鎖"
		},

		effect: {
			ja: "次の相手の番、このワザを受けたポケモンは、にげられない。",
			'zh-tw': "在下個對手的回合，受到這個招式的寶可夢無法撤退。"
		},

		damage: 50,
		cost: ["Colorless", "Colorless", "Colorless"]
	}, {
		name: {
			ja: "いかりのスイング",
			'zh-tw': "怒之橫掃"
		},

		effect: {
			ja: "このポケモンにのっているダメカンの数×50ダメージ。",
			'zh-tw': "造成這隻寶可夢身上放置的傷害指示物的數量×50點傷害。"
		},

		damage: "50×",
		cost: ["Fighting", "Fighting", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 4,
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576716 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [95]
}

export default card