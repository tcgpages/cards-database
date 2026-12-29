import { Card } from "../../../interfaces"
import Set from "../SI"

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
	description: { ja: "ドロドロに ぬかるんだ 足場で 生活する うちに 鍛えられ 強靭な 足腰に なった。" },
	evolveFrom: { ja: "ミズゴロウ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587804,
				tcgplayer: 595630,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [259]
}

export default card