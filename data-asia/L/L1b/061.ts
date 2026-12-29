import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "リングマ" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "ヒメグマ" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ぼうそう" },
			effect: { ja: "このポケモンにダメカンがのっているなら、このポケモンが使うワザのダメージは「+60」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "アームハンマー" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手の山札を上から1枚トラッシュ。" },
		},
		{
			name: { ja: "メガトンラリアット" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670054,
				tcgplayer: 608296,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670054,
				tcgplayer: 608367,
			},
		},
	],
	rarity: "Rare PRIME",
	dexId: [217],
	suffix: "Prime",
}

export default card
