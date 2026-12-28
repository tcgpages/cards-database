import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ギルガルド" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 140,
	types: ["Metal"],

	description: { ja: "王の 素質を 持つ 人間を 見抜くらしい。 認められた 人は やがて 王になると 言われている。" },
	stage: "Stage2",
	evolveFrom: { ja: "ニダンギル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ミラクルガード" },
			effect: { ja: "このポケモンがいるかぎり、自分のポケモン全員の弱点は、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "プロテクトチャージ" },
			damage: 80,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-20」される。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563886,
				tcgplayer: 603644,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563886,
				tcgplayer: 603644,
			},
		},
	],
	rarity: "Rare",
	dexId: [681],
}

export default card
