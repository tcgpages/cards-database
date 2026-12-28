import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ハピナス" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "ラッキー" },
	level: 40,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ナースコール" },
			effect: {
				ja: "自分の番に1回使える。自分の手札を1枚トラッシュ。その後、自分のポケモン1匹から、ダメージカウンターを2個とる。このポケモンが特殊状態なら、または、この番に、すでに別の「ナースコール」を使っていたなら、このパワーは使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "おんがえし" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "自分の手札が6枚になるように、自分の山札からカードを引く。" },
		},
		{
			name: { ja: "すてみタックル" },
			damage: 100,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分にも60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678671,
				tcgplayer: 607066,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678671,
				tcgplayer: 607066,
			},
		},
	],
	rarity: "Rare",
	dexId: [242],
}

export default card
