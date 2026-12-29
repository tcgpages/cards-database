import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "ヒトカゲ",
		'zh-tw': "小火龍"
	},

	illustrator: "saino misaki",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: {
		ja: "熱いものを 好む 性格。 雨に濡れると しっぽの 先から 煙が 出るという。",
		'zh-tw': "天生喜歡熱熱的東西。據說當牠被雨淋濕的時候，尾巴的末端會冒出煙來。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "もえるしっぽ",
			'zh-tw': "燃燒之尾"
		},

		effect: {
			ja: "自分の山札から炎エネルギーを1枚選び、このポケモンにつける。そして山札を切る。",
			'zh-tw': "從自己的牌庫選擇1張【火】能量卡，附於這隻寶可夢身上。並且重洗牌庫。"
		},

		damage: 10,
		cost: ["Fire"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576679 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [4]
}

export default card