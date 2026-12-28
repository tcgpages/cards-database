import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "シェイミ LV.X" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "シェイミ" },
	level: "X",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ふくしゅうのたね" },
			effect: {
				ja: "前の相手の番に、相手のワザのダメージで、自分の草ポケモンがきぜつしていたなら、このポケモンが使うワザの、バトルポケモンに与えるダメージは、すべて「+60」される。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "エネフレア" },
			damage: 50,
			cost: ["Grass", "Colorless"],
			effect: { ja: "のぞむなら、自分の場のエネルギーを好きなだけ選び、自分のポケモンに好きなようにつけ替えてよい。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678597 },
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678597,
				tcgplayer: 607085,
			},
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [492],
}

export default card
