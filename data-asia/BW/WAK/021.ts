import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "シンボラー" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "古代都市の 守り神。 いつも 同じルートを 巡回し 侵入者を 見張っていた。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふいをつく" },
			damage: 40,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604757,
				cardmarket: 567923,
			},
		},
	],
	rarity: "None",
	dexId: [561],
}

export default card
