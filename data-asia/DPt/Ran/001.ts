import { Card } from "../../../interfaces"
import Set from "../Ran"

const card: Card = {
	set: Set,
	name: { ja: "フシギバナ" },
	illustrator: "Ransen! PokémonScramble",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "フシギソウ" },
	level: 56,

	attacks: [
		{
			name: { ja: "ギガドレイン" },
			damage: 50,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "相手に与えたダメージぶんのダメージカウンターを、自分からとる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675942 },
		},
	],
	rarity: "None",
	dexId: [3],
}

export default card
