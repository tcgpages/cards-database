import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "ミズゴロウ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なみのり" },
			damage: 10,
			cost: ["Water"],
		},
		{
			name: { ja: "うずしお" },
			damage: 10,
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のエネルギーを1個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613628,
				cardmarket: 571007,
			},
		},
	],
	rarity: "Promo",
	dexId: [258],
}

export default card
