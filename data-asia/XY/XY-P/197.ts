import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ゴローニャEX" },
	illustrator: "Toyste Beach",
	category: "Pokemon",
	hp: 180,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ロックスマッシュ" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
		{
			name: { ja: "メガトンフォール" },
			damage: 180,
			cost: ["Fighting", "Fighting", "Fighting", "Colorless"],
			effect: { ja: "このポケモンにも60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602101,
				cardmarket: 553693,
			},
		},
	],
	rarity: "Promo",
	dexId: [76],
}

export default card
