import { Card } from "../../../interfaces"
import Set from "../Ran"

const card: Card = {
	set: Set,
	name: { ja: "ギャラドス" },
	illustrator: "Ransen! PokémonScramble",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "コイキング" },
	level: 55,

	attacks: [
		{
			name: { ja: "あばれタックル" },
			damage: 80,
			cost: ["Water", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分にも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675947 },
		},
	],
	rarity: "None",
	dexId: [130],
}

export default card
