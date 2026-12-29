import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "キマワリ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "あたたかい ひざしが エネルギー。 たいようを おいかけて いどうする しゅうせいで しられている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒマナッツ" },
	level: 35,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "くさぶえ" },
			effect: {
				ja: "自分の番に1回使える。自分の草ポケモン全員から、ダメージカウンターをそれぞれ1個ずつとる。このポケモンが特殊状態なら、または、この番に、すでに別のポケモンの「くさぶえ」を使っていたなら、このパワーは使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "はなびらのまい" },
			damage: "30×",
			cost: ["Grass", "Grass"],
			effect: { ja: "コインを3回投げ、オモテ×30ダメージ。オモテが2回以上なら、自分をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698779,
				tcgplayer: 605982,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698779,
				tcgplayer: 605982,
			},
		},
	],
	rarity: "Rare",
	dexId: [192],
}

export default card
