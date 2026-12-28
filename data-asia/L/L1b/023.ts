import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ギャラドス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "いちど すがたを あらわすと まわりを すべて やきつくさないと いかりが しずまらない という。" },
	stage: "Stage1",
	evolveFrom: { ja: "コイキング" },

	attacks: [
		{
			name: { ja: "ハイドロスプラッシュ" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
		},
		{
			name: { ja: "はかいこうせん" },
			damage: 80,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670016,
				tcgplayer: 608258,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670016 },
		},
	],
	rarity: "Holo Rare",
	dexId: [130],
}

export default card
