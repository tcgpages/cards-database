import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "メガニウム" },
	illustrator: "Takashi Yamaguchi",
	category: "Pokemon",
	hp: 150,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "ベイリーフ" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "リーフトランス" },
			effect: { ja: "自分の番に何回でも使える。自分のポケモンについている草エネルギーを1個、自分の別のポケモンにつけ替える。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ソーラービーム" },
			damage: 80,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670002,
				tcgplayer: 608244,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670002,
				tcgplayer: 608315,
			},
		},
	],
	rarity: "Rare PRIME",
	dexId: [154],
	suffix: "Prime",
}

export default card
