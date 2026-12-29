import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ベイリーフ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "くびの まわりから はっさんする スパイスのような かおり には げんきを ださせる こうかがある。" },
	stage: "Stage1",
	evolveFrom: { ja: "チコリータ" },

	attacks: [
		{
			name: { ja: "ぶちかます" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "はっぱカッター" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670000,
				tcgplayer: 608242,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670000 },
		},
	],
	rarity: "Common",
	dexId: [153],
}

export default card
