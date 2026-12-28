import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ルージュラ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "腰を 振るように 歩いている。 油断をすると 思わず 釣られて 踊ってしまうという。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "しょうりのキッス" },
			effect: { ja: "この特性は、このポケモンがベンチにいるなら、自分の番に1回使える。自分のバトルポケモンのHPを「10」回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "だきつく" },
			damage: 30,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564090,
				tcgplayer: 603485,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564090 },
		},
	],
	rarity: "Uncommon",
	dexId: [124],
}

export default card
