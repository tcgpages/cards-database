import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "バシャーモFB LV.X" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "バシャーモFB" },
	level: "X",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "バーニングソウル" },
			effect: {
				ja: "おたがいの場のやけどのポケモンが、ワザによって受けるダメージは、「+40」される。おたがいの場で複数の「バーニングソウル」がはたらいていても、追加されるダメージは「+40」。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ジェットシュート" },
			damage: 80,
			cost: ["Fire", "Colorless"],
			effect: { ja: "次の相手の番、自分が受けるワザのダメージは、「+40」される。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677551,
				tcgplayer: 607435,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 677551 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [257],
	suffix: "SP",
}

export default card
