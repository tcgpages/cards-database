import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "ホエルオーEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 250,
	types: ["Water"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "みずのベール" },
			effect: { ja: "自分の手札からこのポケモンにエネルギーをつけるたび、このポケモンの特殊状態をすべて回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "ハイブリーチング" },
			damage: 120,
			cost: ["Water", "Water", "Water", "Water", "Water"],
			effect: { ja: "このポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563771,
				tcgplayer: 603797,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563771,
				tcgplayer: 603797,
			},
		},
	],
	rarity: "Double rare",
	dexId: [321],
}

export default card
