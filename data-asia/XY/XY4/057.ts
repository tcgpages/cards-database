import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "カラマネロEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 170,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "きょうりょくさいみん" },
			effect: { ja: "この特性は、自分の手札からエネルギーをこのポケモンにつけるたび、1回使える。相手のバトルポケモンをねむりにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "からまりMAX" },
			damage: "60×",
			cost: ["Darkness", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーの数ぶんコインを投げ、オモテの数×60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564015,
				tcgplayer: 603602,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564015 },
		},
	],
	rarity: "Double rare",
	dexId: [687],
}

export default card
