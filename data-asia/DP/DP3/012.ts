import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ツボツボ" },
	illustrator: "Emi Yoshida",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "こうらの なかに きのみを ためる。 そのうち きのみは はっこうして おいしい ジュースに なるのだ。" },
	stage: "Basic",
	level: 25,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ツボのこうら" },
			effect: { ja: "このポケモンは、特殊エネルギーがついている相手のポケモンのワザによるダメージや効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "はっこうどく" },
			damage: 10,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手をどくにする。このワザを受けた相手は、このどくが回復しないかぎり、ポケボディーがはたらかない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698780,
				tcgplayer: 605973,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698780 },
		},
	],
	rarity: "Common",
	dexId: [213],
}

export default card
