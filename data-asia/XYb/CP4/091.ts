import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "ギラティナEX" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 170,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "はんこつのはどう" },
			effect: { ja: "このポケモンは、相手のM進化ポケモンからワザのダメージや効果を受けない。" },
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
			thirdParty: {
				cardmarket: 562770,
				tcgplayer: 605588,
			},
		},
	],
	rarity: "None",
	dexId: [487],
}

export default card
