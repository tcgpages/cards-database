import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "マグカルゴ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "たいおんは やく１まんど。 マグマが かたまって できた カラの すきまから ほのおを ふきだす。" },
	stage: "Stage1",
	evolveFrom: { ja: "マグマッグ" },
	level: 35,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "マグマのよろい" },
			effect: { ja: "このポケモンはねむりまたはマヒにならず、このポケモンが受けているねむりまたはマヒは、すべて回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "ふんえん" },
			damage: 60,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "のぞむなら、自分の山札を1枚トラッシュしてよい。その場合、相手をやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698604,
				tcgplayer: 606855,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698604,
				tcgplayer: 606855,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [219],
}

export default card
