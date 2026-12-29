import { Card } from "../../../interfaces"
import Set from "../L-P"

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
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 608550,
				cardmarket: 566068,
			},
		},
	],
	rarity: "Promo",
	dexId: [157],
}

export default card
