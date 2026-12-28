import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "ジラーチ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さいみんはどう" },
			damage: 10,
			cost: ["Psychic"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "スピードスター" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613611,
				cardmarket: 571012,
			},
		},
	],
	rarity: "Promo",
	dexId: [385],
}

export default card
