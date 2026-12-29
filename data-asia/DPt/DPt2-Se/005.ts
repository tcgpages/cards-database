import { Card } from "../../../interfaces"
import Set from "../DPt2-Se"

const card: Card = {
	set: Set,
	name: { ja: "バリヤード四" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Basic",
	level: 53,

	attacks: [
		{
			name: { ja: "マジックヒール" },
			cost: [],
			effect: { ja: "コインを3回投げ、オモテの数ぶんのダメージカウンターを、自分のポケモンから好きなようにとる。" },
		},
		{
			name: { ja: "バリアアタック" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "次の相手の番、自分が受けるワザのダメージは、「-10」される。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{ type: "normal" },
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { tcgplayer: 608765 },
		},
	],
	rarity: "None",
	dexId: [122],
	suffix: "SP",
}

export default card
