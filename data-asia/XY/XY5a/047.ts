import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ダイノーズ" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 110,
	types: ["Metal"],

	description: { ja: "チビノーズと 呼ばれる 小さな ３つの ユニットを 磁力で 自由自在に 操っている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ノズパス" },

	attacks: [
		{
			name: { ja: "トリプルスマッシュ" },
			damage: "30×",
			cost: ["Metal"],
			effect: { ja: "コインを3回投げ、オモテの数×30ダメージ。" },
		},
		{
			name: { ja: "きょうかノーズ" },
			damage: "50+",
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "このポケモンに「ポケモンのどうぐ」がついているなら、50ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563881,
				tcgplayer: 603691,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563881,
				tcgplayer: 603691,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [476],
}

export default card
