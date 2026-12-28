import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ウソッキー" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "風も ないのに 揺れている 木を 見かけたら それが ウソッキー。 雨の日は 姿を 隠すという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ダブルドロー" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を2枚引く。" },
		},
		{
			name: { ja: "じたばた" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568542 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [185],
}

export default card
