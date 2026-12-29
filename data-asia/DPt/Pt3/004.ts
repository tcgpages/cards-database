import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "バタフリーFB" },
	illustrator: "Lee HyunJung",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],
	stage: "Basic",
	level: 50,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ふくがん" },
			effect: { ja: "相手のバトルポケモンがポケボディーを持っているなら、このポケモンが使うワザの、バトルポケモンに与えるダメージは、すべて「+30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "セレクトパウダー" },
			damage: 30,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "どくまたはやけどのどちらかを選び、相手をその特殊状態にする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677524,
				tcgplayer: 607413,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677524,
				tcgplayer: 607413,
			},
		},
	],
	rarity: "Rare",
	dexId: [12],
	suffix: "SP",
}

export default card
