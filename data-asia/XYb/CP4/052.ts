import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "メガミュウツーEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Psychic"],
	stage: "MEGA",
	evolveFrom: { ja: "ミュウツーEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "サイキックインフィニティ" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "おたがいのバトルポケモンについているエネルギーの数×30ダメージを追加。このワザのダメージは弱点の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562731,
				tcgplayer: 605549,
			},
		},
	],
	rarity: "None",
	dexId: [150],
}

export default card
