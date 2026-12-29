import { Card } from "../../../interfaces"
import Set from "../Ran"

const card: Card = {
	set: Set,
	name: { ja: "スカタンク" },
	illustrator: "Ransen! PokémonScramble",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "スカンプー" },
	level: 35,

	attacks: [
		{
			name: { ja: "いかり" },
			damage: "20+",
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンター×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675954 },
		},
	],
	rarity: "None",
	dexId: [435],
}

export default card
