import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "セレビィEX" },
	illustrator: "Toyste Beach",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "タイムリコール" },
			effect: { ja: "このポケモンがいるかぎり、進化している自分のポケモン全員は、進化前に持っていたワザをすべて使える。[ワザを使うためのエネルギーは必要。]" },
		},
	],

	attacks: [
		{
			name: { ja: "かぜわたり" },
			damage: 60,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568393,
				tcgplayer: 601640,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 568393,
				tcgplayer: 601640,
			},
		},
	],
	rarity: "Rare",
	dexId: [251],
}

export default card
