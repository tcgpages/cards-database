import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ハヤシガメ" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: { ja: "きれいな 水が わき出る 場所を 知っていて 仲間の ポケモンを 背中に 乗せて そこまで 運ぶ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ナエトル" },

	attacks: [
		{
			name: { ja: "メガドレイン" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "はっぱカッター" },
			damage: 80,
			cost: ["Grass", "Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564883,
				tcgplayer: 599219,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [388],
}

export default card
