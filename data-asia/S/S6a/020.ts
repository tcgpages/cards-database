import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "ヌマクロー",
		'zh-tw': "沼躍魚"
	},

	illustrator: "tetsuya koizumi",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: {
		ja: "ドロドロに ぬかるんだ 足場で 生活する うちに 鍛えられ 強靭な 足腰に なった。",
		'zh-tw': "生活在黏稠泥濘的地上，久而久之鍛鍊出了強韌的下盤。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "どろかけ",
			'zh-tw': "擲泥"
		},

		damage: 30,
		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "エネループ",
			'zh-tw': "能量閉環"
		},

		effect: {
			ja: "このポケモンについているエネルギーを1個選び、手札にもどす。",
			'zh-tw': "選擇1個這隻寶可夢身上附加的能量，放回手牌。"
		},

		damage: 80,
		cost: ["Water", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	evolveFrom: { ja: "ミズゴロウ" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570483 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [259]
}

export default card