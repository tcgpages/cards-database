import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "オニシズクモ",
		'zh-tw': "滴蛛霸"
	},

	illustrator: "KIYOTAKA OSHIYAMA",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: {
		ja: "頭の 水泡の 中に シズクモを 入れて エサの 残りを 食べさせながら 世話を するのだ。",
		'zh-tw': "把滴蛛放進頭上的水泡裡，一邊餵牠吃剩的食物，一邊照顧牠。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "むしくい",
			'zh-tw': "蟲咬"
		},

		damage: 30,
		cost: ["Grass"]
	}, {
		name: {
			ja: "あわだまとばし",
			'zh-tw': "飛射泡彈"
		},

		effect: {
			ja: "このポケモンについているエネルギーを1個選び、ベンチポケモンにつけ替える。",
			'zh-tw': "選擇1個這隻寶可夢身上附加的能量，改附於備戰寶可夢身上。"
		},

		damage: 110,
		cost: ["Grass", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	evolveFrom: { ja: "シズクモ" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570471 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [752]
}

export default card