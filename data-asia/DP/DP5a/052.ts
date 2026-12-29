import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "フォレトス" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "こうてつの カラで まもられている。 すきまから めだまが のぞいているが なかみの しょうたいは なぞのまま。" },
	stage: "Stage1",
	evolveFrom: { ja: "クヌギダマ" },
	level: 43,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "アイアンシェル" },
			effect: {
				ja: "このポケモンに、手札から基本エネルギーをつけるたび、このポケモンの持ち主はコインを1回投げる。ウラなら、「フォレトス」以外のおたがいのポケモン全員に、ダメージカウンターを、それぞれ2個ずつのせる。ワザの効果でエネルギーをつけたなら、このボディーははたらかない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "だいばくはつ" },
			damage: 100,
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "自分にも40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698509,
				tcgplayer: 606898,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698509,
				tcgplayer: 606898,
			},
		},
	],
	rarity: "Rare",
	dexId: [205],
}

export default card
