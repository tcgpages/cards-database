import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "ブースターEX" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 170,
	types: ["Fire"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "もらいび" },
			effect: { ja: "自分のポケモンについている炎エネルギーを1個選び、このポケモンにつけ替える。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ブレイズボール" },
			damage: "50+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563122,
				tcgplayer: 605462,
			},
		},
	],
	rarity: "Double rare",
	dexId: [136],
}

export default card
