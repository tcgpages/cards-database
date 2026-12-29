import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "あらゆる ものが はっする はどうを キャッチする のうりょくを もつ。ひとの ことばを りかいできる。" },
	stage: "Stage1",
	evolveFrom: { ja: "リオル" },
	level: 30,

	attacks: [
		{
			name: { ja: "フェイント" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "このワザは、相手の抵抗力に関係なく、ダメージを与える。" },
		},
		{
			name: { ja: "はどうだん" },
			damage: 40,
			cost: ["Fighting", "Fighting"],
			effect: { ja: "相手のベンチポケモン1匹にも、20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
		},
		{ type: "holo" },
	],
	rarity: "Holo Rare",
	dexId: [448],
}

export default card
