import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "アズマオウ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "頭の ツノで 川底にある 岩を くり抜いて 巣を 作る。 タマゴを 命がけで 守る。" },
	stage: "Stage1",
	evolveFrom: { ja: "トサキント" },

	attacks: [
		{
			name: { ja: "ぬれたつの" },
			damage: "10+",
			cost: ["Water"],
			effect: { ja: "この番、このポケモンのHPを回復していたなら、80ダメージを追加。" },
		},
		{
			name: { ja: "とつげき" },
			damage: 40,
			cost: ["Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563397,
				tcgplayer: 604113,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563397 },
		},
	],
	rarity: "Common",
	dexId: [119],
}

export default card
