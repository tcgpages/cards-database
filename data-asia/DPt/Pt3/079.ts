import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "レックウザC LV.X" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "レックウザC" },
	level: "X",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ドラゴンスピリット" },
			effect: {
				ja: "このポケモンが、バトル場で相手のワザのダメージを受けたとき（このポケモンのHPがなくなった場合はのぞく）、自分のトラッシュのエネルギーを1枚、このポケモンにつけてよい。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ファイナルブラスト" },
			damage: 200,
			cost: ["Water", "Psychic", "Fighting", "Colorless"],
			effect: { ja: "自分のエネルギーをすべてトラッシュ。自分の手札が1枚もないなら、エネルギーをトラッシュする効果はなくなる。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677630,
				tcgplayer: 607437,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 677630 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [384],
	suffix: "SP",
}

export default card
