import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ニダンギル" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],

	description: { ja: "２本の 剣による 複雑な 連続攻撃を 防ぐことは 剣の 達人でも 不可能だ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒトツキ" },

	attacks: [
		{
			name: { ja: "みねうち" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンの残りHPが「10」になるように、ダメカンをのせる。" },
		},
		{
			name: { ja: "きりさく" },
			damage: 60,
			cost: ["Metal", "Metal", "Colorless"],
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
				cardmarket: 563885,
				tcgplayer: 603659,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563885,
				tcgplayer: 603659,
			},
		},
	],
	rarity: "Common",
	dexId: [680],
}

export default card
