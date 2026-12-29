import { Card } from "../../../interfaces"
import Set from "../Ran"

const card: Card = {
	set: Set,
	name: { ja: "スターミー" },
	illustrator: "Ransen! PokémonScramble",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ヒトデマン" },
	level: 43,

	attacks: [
		{
			name: { ja: "スパイラルドレイン" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンターを1個とる。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675946 },
		},
	],
	rarity: "None",
	dexId: [121],
}

export default card
