import { Card } from "../../../interfaces"
import Set from "../Ran"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Ransen! PokémonScramble",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],
	stage: "Basic",
	level: 16,

	attacks: [
		{
			name: { ja: "ボルテッカー" },
			damage: 60,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675948 },
		},
	],
	rarity: "None",
	dexId: [25],
}

export default card
