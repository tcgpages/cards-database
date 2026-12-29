import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "シェイミLV.X" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "シェイミ" },
	level: "X",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "かんしゃのきもち" },
			effect: {
				ja: "自分の場の草ポケモン全員（「シェイミ」はのぞく）の最大HPは、それぞれ「40」ずつ大きくなる。自分の場で、すでに別の「かんしゃのきもち」がはたらいているなら、このボディーははたらかない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "シードフレア" },
			damage: "40+",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、自分の手札の草エネルギーを好きなだけ選び、自分のポケモンに好きなようにつけてよい。その場合、つけたエネルギーの枚数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 690571 },
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 690571,
				tcgplayer: 608217,
			},
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [492],
}

export default card
