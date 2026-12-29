import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ニドクイン" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 140,
	types: ["Psychic"],

	description: { ja: "硬くて 針のような ウロコが 体を 覆っている。 興奮すると 針が 逆立つ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ニドリーナ" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Ω（オメガ）連打" },
			effect: { ja: "このポケモンは、ワザを2回連続で使える。（1回目で相手のバトルポケモンがきぜつしたなら、次のポケモンが出た後、2回目を使う。）" },
		},
	],

	attacks: [
		{
			name: { ja: "どくづき" },
			damage: 30,
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
		{
			name: { ja: "ダイナマイトパンチ" },
			damage: 70,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "弱点の計算をせずに、このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563862,
				tcgplayer: 603684,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563862,
				tcgplayer: 603684,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [31],
}

export default card
