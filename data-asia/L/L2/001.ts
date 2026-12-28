import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ナゾノクサ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "つきのひかりを あびて めざめると あちこち うごきまわる。 ひるまは じめんのなかで じっとしている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ともだちをさがす" },
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、自分の山札の草ポケモンを1枚、相手に見せてから、手札に加える。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668998,
				tcgplayer: 608795,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668998 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668998 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668998 },
		},
	],
	rarity: "Common",
	dexId: [43],
}

export default card
