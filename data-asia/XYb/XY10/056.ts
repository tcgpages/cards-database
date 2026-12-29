import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "プテラ" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "甲高い 声で 叫びながら 古代の 大空を 飛んでいたとされる どうもうな ポケモン。" },
	stage: "RESTORED",
	evolveFrom: { ja: "ひみつのコハク プテラ" },

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 30,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ジェットドラフト" },
			damage: 120,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについている特殊エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562998,
				tcgplayer: 602940,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562998 },
		},
	],
	rarity: "Uncommon",
	dexId: [142],
}

export default card
