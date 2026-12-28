import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "レディアン" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "ほしあかりを エネルギーにする。 よぞらの ほしの かずが ふえると せなかの もようが おおきくなる。" },
	stage: "Stage1",
	evolveFrom: { ja: "レディバ" },
	level: 39,

	attacks: [
		{
			name: { ja: "れんぞくパンチ" },
			damage: "20×",
			cost: ["Colorless"],
			effect: { ja: "コインを4回投げ、オモテ×20ダメージ。" },
		},
		{
			name: { ja: "バトンタッチ" },
			damage: 50,
			cost: ["Grass", "Grass"],
			effect: { ja: "のぞむなら、自分を自分のベンチポケモンと入れ替えてよい。その場合、自分のエネルギーを好きなだけ選び、新しく出したバトルポケモンにつけ替える。" },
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
				cardmarket: 698449,
				tcgplayer: 606908,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698449,
				tcgplayer: 606908,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [166],
}

export default card
