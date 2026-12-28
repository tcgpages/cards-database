import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "アメモース" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "目玉模様の 触角を 持つ。 ４枚の ハネで 浮かび上がり 前後左右に 動くことができる。" },
	stage: "Stage1",
	evolveFrom: { ja: "アメタマ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ツールリバース" },
			effect: { ja: "自分の場のポケモンについている「ポケモンのどうぐ」を1枚選び、手札にもどす。この特性は、自分の番に何回でも使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "むしくい" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567514,
				tcgplayer: 602749,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567514,
				tcgplayer: 602749,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [284],
}

export default card
