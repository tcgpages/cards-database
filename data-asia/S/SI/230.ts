import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラル デスマス",
		'zh-tw': "伽勒爾 哭哭面具"
	},

	illustrator: "SATOSHI NAKAI",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: {
		ja: "強い 恨みを もつ 魂に 古代の 粘土板が 引き寄せられ ポケモンに なったと いわれる。",
		'zh-tw': "據說牠是古代黏土板被帶有強烈怨念的靈魂 吸引後誕生的寶可夢。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ぶんまわす",
			'zh-tw': "狂舞揮打"
		},

		effect: {
			ja: "コインを1回投げオモテなら、30ダメージ追加。",
			'zh-tw': "擲1次硬幣若為正面，則增加30點傷害。"
		},

		damage: "10+",
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587940,
				tcgplayer: 595796,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [562]
}

export default card