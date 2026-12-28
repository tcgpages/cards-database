import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ソーナンス" },
	illustrator: "match",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "まっくろな シッポを かくすため くらやみで ひっそりと いきている。 じぶんからは こうげき しない。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ふんばりしばり" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手のバトルポケモンの「にげるエネルギー」は、2個ぶん多くなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ころばす" },
			damage: "20+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608579,
				cardmarket: 566154,
			},
		},
	],
	rarity: "Promo",
	dexId: [202],
}

export default card
