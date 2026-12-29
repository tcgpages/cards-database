import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "メガメタグロスEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Metal"],
	stage: "MEGA",
	evolveFrom: { ja: "メタグロスEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ガトリングスラッグ" },
			damage: "130+",
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている鋼エネルギーの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602007,
				cardmarket: 553229,
			},
		},
	],
	rarity: "Promo",
	dexId: [376],
}

export default card
