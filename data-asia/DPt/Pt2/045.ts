import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "マタドガス" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ドガース" },
	level: 47,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "カモフラガス" },
			effect: { ja: "このポケモンがこんらんなら、このポケモンがきぜつしても、相手プレイヤーはサイドをとることができない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ダメージノイローゼ" },
			cost: ["Colorless"],
			effect: { ja: "自分のダメージカウンターと同じ数のダメージカウンターを、相手にのせる。のせた場合、自分をこんらんにする。" },
		},
		{
			name: { ja: "スモッグ" },
			damage: 20,
			cost: ["Psychic"],
			effect: { ja: "相手をどくにする。" },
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
				cardmarket: 678125,
				tcgplayer: 607226,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678125,
				tcgplayer: 607226,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [110],
}

export default card
