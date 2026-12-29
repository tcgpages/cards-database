import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "シャワーズEX" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 180,
	types: ["Water"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "バブルドレイン" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "ディープスコール" },
			damage: "130-",
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージぶん、このワザのダメージは小さくなる。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602098,
				cardmarket: 553678,
			},
		},
	],
	rarity: "Promo",
	dexId: [134],
}

export default card
