import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "フレフワン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 90,
	types: ["Fairy"],

	description: { ja: "さまざまな においを 作り出す。 相手の 嫌がる においを 出して 戦いを 有利に 進めるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "シュシュプ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "フェアリートランス" },
			effect: { ja: "自分の場のポケモンについている妖エネルギーを1個選び、自分の別のポケモンにつけ替える。この特性は、自分の番に何回でも使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ようせいのかぜ" },
			damage: 60,
			cost: ["Fairy", "Fairy", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564472,
				tcgplayer: 603144,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564472,
				tcgplayer: 603144,
			},
		},
	],
	rarity: "Rare",
	dexId: [683],
}

export default card
