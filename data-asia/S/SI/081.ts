import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "キングラーVMAX",
		'zh-tw': "巨鉗蟹VMAX"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 330,
	types: ["Water"],
	stage: "VMAX",

	attacks: [{
		name: {
			ja: "あわまつり",
			'zh-tw': "泡沫祭"
		},

		effect: {
			ja: "自分の山札から水エネルギーを5枚まで選び、自分のポケモンに好きなようにつける。そして山札を切る。",
			'zh-tw': "從自己的牌庫選擇最多5張【水】能量卡，以任意方式附於自己的寶可夢身上。並且重洗牌庫。"
		},

		cost: ["Water"]
	}, {
		name: {
			ja: "キョダイバサミ",
			'zh-tw': "超極巨鉗制利剪"
		},

		effect: {
			ja: "このポケモンにも30ダメージ。",
			'zh-tw': "這隻寶可夢也受到30點傷害。"
		},

		damage: 240,
		cost: ["Water", "Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "F",
	evolveFrom: { ja: "キングラーV" },
	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 587791 },
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [99]
}

export default card