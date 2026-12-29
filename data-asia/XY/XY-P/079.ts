import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "メガゲンガーEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Psychic"],
	stage: "MEGA",
	evolveFrom: { ja: "ゲンガーEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ホロウガイスト" },
			damage: 120,
			cost: ["Psychic", "Psychic", "Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくとこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 601984,
				cardmarket: 553114,
			},
		},
	],
	rarity: "Promo",
	dexId: [94],
}

export default card
