import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "デンチュラ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "電気を 帯びた 糸で つくる バリアは 相手を しびれさせるので 守るだけでなく 武器にもなる。" },
	stage: "Stage1",
	evolveFrom: { ja: "バチュル" },

	attacks: [
		{
			name: { ja: "ほうでん" },
			damage: "30×",
			cost: ["Lightning"],
			effect: { ja: "このポケモンについている雷エネルギーをすべてトラッシュし、トラッシュしたエネルギーの枚数×30ダメージ。" },
		},
		{
			name: { ja: "シグナルビーム" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568446,
				tcgplayer: 601666,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568446,
				tcgplayer: 601666,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [596],
}

export default card
