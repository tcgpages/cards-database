import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "エレキッド" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 30,
	types: ["Lightning"],

	description: { ja: "どんなに はげしい あらしでも かみなりが なっていれば たのしそうに あそびまわる。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "てんしのねがお" },
			effect: { ja: "このポケモンは、ねむりならワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "バリバリボール" },
			cost: [],
			effect: { ja: "相手のポケモン1匹に、20ダメージ。このワザのダメージは弱点・抵抗力の計算をしない。このポケモンをねむりにする。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668813,
				tcgplayer: 608404,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668813 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668813 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668813 },
		},
	],
	rarity: "Rare",
	dexId: [239],
}

export default card
