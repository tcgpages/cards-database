import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "メルメタルV",
		'zh-tw': "美錄梅塔V"
	},

	illustrator: "sadaji",
	category: "Pokemon",
	hp: 220,
	types: ["Metal"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "アームチャージ",
			'zh-tw': "臂充能"
		},

		effect: {
			ja: "のぞむなら、自分の手札から鋼エネルギーを1枚選び、このポケモンにつける。",
			'zh-tw': "若希望，從自己的手牌選擇1張【鋼】能量卡，附於這隻寶可夢身上。"
		},

		damage: 50,
		cost: ["Metal", "Metal"]
	}, {
		name: {
			ja: "メガトンパンチ",
			'zh-tw': "百萬噸重拳"
		},

		damage: 140,
		cost: ["Metal", "Metal", "Metal"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 3,
	regulationMark: "F",
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576702 },
			languages: ["ja"],
		},
	],
	rarity: "Holo Rare V",
	dexId: [809]
}

export default card