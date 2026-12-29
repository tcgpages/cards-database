import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ヤドラン" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "はげしい たたかいで シッポに かみついた シェルダーが はずれると もとの ヤドンに もどってしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤドン" },

	attacks: [
		{
			name: { ja: "おおあくび" },
			damage: 30,
			cost: ["Water"],
			effect: { ja: "このポケモンと相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "マッドキネシス" },
			damage: "30+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている超エネルギーの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669932,
				tcgplayer: 608020,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669932,
				tcgplayer: 608091,
			},
		},
	],
	rarity: "Rare",
	dexId: [80],
}

export default card
