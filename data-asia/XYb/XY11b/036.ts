import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "マリル" },
	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 60,
	types: ["Fairy"],

	description: { ja: "尻尾の 先には 水より 軽い 油が つまっているので 浮き袋の かわりに なるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "バブルドレイン" },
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
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562595,
				tcgplayer: 603296,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562595 },
		},
	],
	rarity: "Common",
	dexId: [183],
}

export default card
