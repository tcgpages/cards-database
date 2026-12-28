import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ガーディ",
		'zh-tw': "卡蒂狗"
	},

	illustrator: "Narumi Sato",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "あたためる",
			'zh-tw': "升溫"
		},

		effect: {
			ja: "自分の山札から炎エネルギーを1枚選び、自分のポケモンにつける。そして山札を切る。",
			'zh-tw': "從自己的牌庫選擇1張【火】能量卡，附於自己的寶可夢身上。並且重洗牌庫。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "かえん",
			'zh-tw': "烈焰"
		},

		damage: 30,
		cost: ["Fire", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "忠実な 性格で 親の トレーナーを 守るため 必死に 相手に 吠えかかる。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587759,
				tcgplayer: 595577,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [58]
}

export default card