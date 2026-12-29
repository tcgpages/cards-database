import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ガルーラ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "あんぜんな ばしょなら こどもも おなかの ふくろから でて あそぶ。 おやは それを じっと みまもる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぐるぐるパンチ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "ピヨピヨパンチ" },
			damage: "50×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668848,
				tcgplayer: 608439,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668848 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668848 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668848 },
		},
	],
	rarity: "Common",
	dexId: [115],
}

export default card
