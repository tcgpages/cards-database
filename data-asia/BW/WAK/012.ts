import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "マリルリ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "長い 耳は 優れた センサー。 水の中の 音を ききわけて なにが 動いているのか わかる。" },
	stage: "Stage1",
	evolveFrom: { ja: "マリル" },

	attacks: [
		{
			name: { ja: "バブルドレイン" },
			damage: 50,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567914 },
		},
	],
	rarity: "None",
	dexId: [184],
}

export default card
