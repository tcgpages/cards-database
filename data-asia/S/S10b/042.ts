import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "アローラ ラッタ",
		'zh-tw': "阿羅拉 拉達"
	},

	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: {
		ja: "コラッタたちを 率いて 群れを 作る。 群れ同士は 仲が 悪く エサ場を 巡り 激しく 争う。",
		'zh-tw': "每天夜裡都會為了尋找食物而潛入人們家中。牠們的大量出現已經成了社會問題。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "みつけだす",
			'zh-tw': "找出"
		},

		effect: {
			ja: "自分の山札から好きなカードを1枚選び、手札に加える。そして山札を切る。",
			'zh-tw': "從自己的牌庫任意選擇1張卡加入手牌。並且重洗牌庫。"
		},

		cost: ["Darkness"]
	}, {
		name: {
			ja: "いかりのまえば",
			'zh-tw': "怒之門牙"
		},

		effect: {
			ja: "相手のバトルポケモンの残りHPが「10」になるように、ダメカンをのせる。",
			'zh-tw': "在對手的戰鬥寶可夢身上放置傷害指示物直到剩餘HP變為「10」為止。"
		},

		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "F",
	evolveFrom: { ja: "アローラ コラッタ" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576660 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [20]
}

export default card