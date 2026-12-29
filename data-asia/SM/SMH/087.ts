import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ラルトス" },
	illustrator: "Yumi",
	category: "Pokemon",
	hp: 60,
	types: ["Fairy"],

	description: { ja: "赤いツノで 人や ポケモンの 温かな 気持ちを キャッチすると 全身が ほのかに 熱くなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ドレインキッス" },
			damage: 10,
			cost: ["Fairy"],
			effect: { ja: "このポケモンのHPを「10」回復する。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564965,
				tcgplayer: 599303,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [280],
}

export default card
