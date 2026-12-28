import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "ギギギアル" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 140,
	types: ["Metal"],

	description: { ja: "赤い コアは エネルギータンクの 役割。 チャージした エネルギーを トゲから 周囲に 撃ち出す。" },
	stage: "Stage2",
	evolveFrom: { ja: "ギギアル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ギアチェンジ" },
			effect: { ja: "自分のポケモンについている鋼エネルギーを1個選び、自分の別のポケモンにつけ替える。この特性は、自分の番に何回でも使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ギアソーサー" },
			damage: "80×",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×80ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570030,
				tcgplayer: 600810,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 570030,
				tcgplayer: 600810,
			},
		},
	],
	rarity: "Rare",
	dexId: [601],
}

export default card
