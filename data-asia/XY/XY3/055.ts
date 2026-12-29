import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "コジョンド" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "腕の 体毛を ムチのように あつかう。 両腕の 攻撃は 目にも 止まらぬ 速さ。" },
	stage: "Stage1",
	evolveFrom: { ja: "コジョフー" },

	attacks: [
		{
			name: { ja: "エアロターン" },
			damage: 40,
			cost: ["Fighting"],
			effect: { ja: "このポケモンと、ついているすべてのカードを、手札にもどす。" },
		},
		{
			name: { ja: "とびひざげり" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564110,
				tcgplayer: 603505,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564110 },
		},
	],
	rarity: "Common",
	dexId: [620],
}

export default card
