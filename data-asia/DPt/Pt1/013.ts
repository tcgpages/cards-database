import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "マスキッパ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Basic",
	level: 38,

	attacks: [
		{
			name: { ja: "のびるつる" },
			cost: ["Grass"],
			effect: { ja: "相手のベンチポケモン2匹に、それぞれ10ダメージ。" },
		},
		{
			name: { ja: "すいとる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンターを2個とる。" },
		},
		{
			name: { ja: "マスエキス" },
			damage: 30,
			cost: ["Grass", "Grass"],
			effect: { ja: "ダメージを与えるとき、すでに相手にダメージカウンターがのっているなら、相手をどくとやけどにする。" },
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
				cardmarket: 678595,
				tcgplayer: 607068,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678595,
				tcgplayer: 607068,
			},
		},
	],
	rarity: "Rare",
	dexId: [455],
}

export default card
