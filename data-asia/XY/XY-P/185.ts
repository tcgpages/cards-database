import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "クチートEX" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 150,
	types: ["Fairy"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ひらてうち" },
			damage: 20,
			cost: ["Fairy"],
		},
		{
			name: { ja: "ワンダーボム" },
			damage: 100,
			cost: ["Fairy", "Fairy", "Fairy"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602089,
				cardmarket: 553633,
			},
		},
	],
	rarity: "Promo",
	dexId: [303],
}

export default card
