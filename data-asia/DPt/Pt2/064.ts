import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "コドラ" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],
	stage: "Stage1",
	evolveFrom: { ja: "ココドラ" },
	level: 37,

	attacks: [
		{
			name: { ja: "ヘビーメタル" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の鋼エネルギーの数ぶんコインを投げ、オモテ×20ダメージを追加。" },
		},
		{
			name: { ja: "いしあたま" },
			damage: 40,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、自分が受けるワザのダメージは、「-10」される。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678144,
				tcgplayer: 607210,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678144,
				tcgplayer: 607210,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [305],
}

export default card
