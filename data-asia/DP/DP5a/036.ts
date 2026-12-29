import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ミカルゲ" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "１０８この たましいが あつまって うまれた ポケモン。かなめいしの ひびわれに つながれている。" },
	stage: "Basic",
	level: 44,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "のろいのいぶき" },
			effect: {
				ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。ダメージカウンターがのっているおたがいのポケモン全員に、ダメージカウンターを、それぞれ1個ずつのせる。この番に、すでに別の「のろいのいぶき」を使っていたなら、このパワーは使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "いたみをうつす" },
			cost: ["Psychic"],
			effect: { ja: "自分のポケモンのダメージカウンターを1個選び、相手のポケモンにのせ替える。" },
		},
	],

	weaknesses: [],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698485,
				tcgplayer: 606927,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698485,
				tcgplayer: 606927,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [442],
}

export default card
