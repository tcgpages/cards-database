import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "フーディンEX" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 160,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "スプーンまげ" },
			effect: {
				ja: "この特性は、手札から「メガフーディンEX」を出して、このポケモンが進化するとき、1回使える。進化する前に、相手のバトルポケモンにダメカンを2個のせ、相手のベンチポケモン1匹にもダメカンを3個のせる。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "サプレッション" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "エネルギーがついている相手のポケモン全員に、ダメカンをそれぞれ3個ずつのせる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563022,
				tcgplayer: 602964,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563022 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [65],
}

export default card
