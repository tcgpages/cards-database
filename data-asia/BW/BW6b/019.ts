import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ケルディオEX" },
	illustrator: "Toyste Beach",
	category: "Pokemon",
	hp: 170,
	types: ["Water"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "かけつける" },
			effect: { ja: "このポケモンを自分のバトルポケモンと入れ替える。この特性は、このポケモンがベンチにいるなら、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "しんぴのつるぎ" },
			damage: "50+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている水エネルギーの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568431,
				tcgplayer: 601647,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 568431 },
		},
	],
	rarity: "Rare",
	dexId: [647],
}

export default card
