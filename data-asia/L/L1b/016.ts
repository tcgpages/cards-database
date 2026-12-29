import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "バクフーン" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "もえさかる たいもうを こすりあわせ ばくふうを おこして こうげきする おおわざを かくしもっている。" },
	stage: "Stage2",
	evolveFrom: { ja: "マグマラシ" },

	attacks: [
		{
			name: { ja: "マグマパンチ" },
			damage: 50,
			cost: ["Fire", "Colorless"],
		},
		{
			name: { ja: "ほのおのうず" },
			damage: 120,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670009,
				tcgplayer: 608251,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670009 },
		},
	],
	rarity: "Uncommon",
	dexId: [157],
}

export default card
