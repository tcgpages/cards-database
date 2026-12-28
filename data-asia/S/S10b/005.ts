import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "アローラ ナッシーV",
		'zh-tw': "阿羅拉 椰蛋樹V"
	},

	illustrator: "MUGENUP",
	category: "Pokemon",
	hp: 240,
	types: ["Grass"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "のびのびそだつ",
			'zh-tw': "悠悠成長"
		},

		effect: {
			ja: "コインを1回投げオモテなら、自分の山札から草エネルギーを5枚まで選び、自分のポケモンに好きなようにつける。そして山札を切る。",
			'zh-tw': "擲1次硬幣若為正面，則從自己的牌庫選擇最多5張【草】能量卡，以任意方式附於自己的寶可夢身上。並且重洗牌庫。"
		},

		cost: ["Grass"]
	}, {
		name: {
			ja: "ブンブンヘッド",
			'zh-tw': "嗡嗡頭擊"
		},

		effect: {
			ja: "相手のポケモン1匹に、このポケモンについている草エネルギーの数×30ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的1隻寶可夢，受到這隻寶可夢身上附加的【草】能量的數量×30點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "F",
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576658 },
			languages: ["ja"],
		},
	],
	rarity: "Holo Rare V",
	dexId: [103]
}

export default card