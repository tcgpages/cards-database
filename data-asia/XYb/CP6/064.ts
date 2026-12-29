import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "コラッタ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],

	description: { ja: "キバは 長くて鋭い。 一生 のびつづけるので 固いモノを かじって けずる。" },
	stage: "Basic",
	level: 9,

	abilities: [
		{
			type: "Ability",
			name: { ja: "いたずらまえば" },
			effect: { ja: "この特性は、このカードを手札からベンチに出したとき、1回使える。相手のバトルポケモンについている「ポケモンのどうぐ」をトラッシュする。" },
		},
	],

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562520,
				tcgplayer: 606156,
			},
		},
	],
	rarity: "Common",
	dexId: [19],
}

export default card
