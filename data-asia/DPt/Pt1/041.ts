import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "クロバットG" },
	illustrator: "Makoto Imai",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Basic",
	level: 44,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "フラッシュバイツ" },
			effect: { ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。相手のポケモン1匹に、ダメージカウンターを1個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "どくどくのキバ" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手をどくにする。ポケモンチェックのとき、このどくでのせるダメージカウンターの数は2個になる。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678628,
				tcgplayer: 607093,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678628,
				tcgplayer: 607093,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [169],
	suffix: "SP",
}

export default card
