import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ビークイン" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "ミツハニー" },
	level: 44,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "みどりのいげん" },
			effect: {
				ja: "このボディーは、自分のサイドの枚数が、相手のサイドの枚数より多いなら、はたらく。このポケモンが使うワザの、バトルポケモンに与えるダメージは、自分のベンチの草ポケモンの数×10ダメージぶん大きくなる。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ビードレイン" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "相手に与えたダメージぶんのダメージカウンターを、自分からとる。" },
		},
		{
			name: { ja: "ビーパウダー" },
			damage: 50,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを2回投げ、すべてオモテなら、相手をどくとやけどとマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690566,
				tcgplayer: 608232,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690566,
				tcgplayer: 608232,
			},
		},
	],
	rarity: "Rare",
	dexId: [416],
}

export default card
