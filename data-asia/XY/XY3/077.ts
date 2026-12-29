import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ヤルキモノ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "心臓の 鼓動が 速く 全身の 血が たぎっているため １秒も じっと していられない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ナマケロ" },

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "とつげき" },
			damage: 70,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564132,
				tcgplayer: 603541,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564132 },
		},
	],
	rarity: "Common",
	dexId: [288],
}

export default card
