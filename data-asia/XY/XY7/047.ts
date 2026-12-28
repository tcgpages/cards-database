import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ダンバル" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "磁力の 波長で 仲間と 会話する。 群れになった ダンバルは 一糸乱れぬ 動きを する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: ["Metal"],
		},
		{
			name: { ja: "かいてんアタック" },
			damage: 30,
			cost: ["Metal", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563559,
				tcgplayer: 603907,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563559 },
		},
	],
	rarity: "Common",
	dexId: [374],
}

export default card
