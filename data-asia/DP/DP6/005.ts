import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ジュカイン" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "ジュプトル" },
	level: 56,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "エナジートランス" },
			effect: { ja: "自分の番に何回でも使える。自分のポケモンの草エネルギーを1個選び、自分の別のポケモンにつけ替える。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "どくのはっぱ" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手をどくにする。" },
		},
		{
			name: { ja: "スライスドレイン" },
			damage: 60,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンターを2個とる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690564,
				tcgplayer: 608213,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 690564,
				tcgplayer: 608213,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [254],
}

export default card
