import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "メガオニゴーリEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Water"],
	stage: "MEGA",
	evolveFrom: { ja: "オニゴーリEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "クライオマウス" },
			damage: "100+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにダメカンが10個以上のっているなら、150ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563379,
				tcgplayer: 604014,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563379 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [362],
}

export default card
