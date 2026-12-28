import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "マタドガス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "ゴミから はっせいする ガスを たべて おおきくなる。ごくまれに ３つごの マタドガスが みつかる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドガース" },
	level: 42,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "どくどくウィルス" },
			effect: { ja: "ポケモンチェックのとき、おたがいのどくのポケモン全員に、どくでのせるダメージカウンターの数は、それぞれ1個ぶんずつ多くなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "どぎついガス" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をどくとこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698692,
				tcgplayer: 606812,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698692,
				tcgplayer: 606812,
			},
		},
	],
	rarity: "Rare",
	dexId: [110],
}

export default card
