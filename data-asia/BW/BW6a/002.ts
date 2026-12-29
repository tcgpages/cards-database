import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "クサイハナ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "口から たれている ミツは ２キロ 離れていても 鼻が まがるほど 猛烈に くさい。" },
	stage: "Stage1",
	evolveFrom: { ja: "ナゾノクサ" },

	attacks: [
		{
			name: { ja: "くさいにおい" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンと相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "どくのこな" },
			damage: 40,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568538,
				tcgplayer: 601557,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568538,
				tcgplayer: 601557,
			},
		},
	],
	rarity: "Common",
	dexId: [44],
}

export default card
