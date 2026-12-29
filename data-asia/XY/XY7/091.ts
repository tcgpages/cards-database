import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ギラティナEX" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 170,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "はんこつのはどう" },
			effect: { ja: "このポケモンは、相手のＭ進化ポケモンからワザのダメージや効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "カオスウィール" },
			damage: 100,
			cost: ["Grass", "Psychic", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、相手は手札から、「ポケモンのどうぐ」「特殊エネルギー」を出してつけられず「スタジアム」も出せない。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563603 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563603 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [487],
}

export default card
