import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "ゲッコウガex" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 300,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "ゲコガシラ" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "へんげんしゅりけん" },
			damage: "100+",
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、100ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 761037,
				tcgplayer: 593379,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [658],
}

export default card
