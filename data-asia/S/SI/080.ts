import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "キングラーV",
		'zh-tw': "巨鉗蟹V"
	},

	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 220,
	types: ["Water"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "あわふらし",
			'zh-tw': "降泡沫"
		},

		effect: {
			ja: "コインを1回投げオモテなら、自分の山札から水エネルギーを5枚まで選び、自分のポケモンに好きなようにつける。そして山札を切る。",
			'zh-tw': "擲1次硬幣若為正面，從自己的牌庫選擇最多5張【水】能量卡，以任意方式附於自己的寶可夢身上。並且重洗牌庫。"
		},

		cost: ["Water"]
	}, {
		name: {
			ja: "あばれバサミ",
			'zh-tw': "暴亂鉗"
		},

		effect: {
			ja: "このポケモンにも30ダメージ。",
			'zh-tw': "這隻寶可夢也受到30點傷害。"
		},

		damage: 200,
		cost: ["Water", "Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587790,
				tcgplayer: 595614,
			},
			languages: ["ja"],
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 595614 },
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [99]
}

export default card