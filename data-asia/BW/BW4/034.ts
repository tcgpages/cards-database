import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ヤドキング" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "シェルダーに かまれたことによって ノーベル賞を 受賞した 科学者並の 知能を 得た。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤドン" },

	attacks: [
		{
			name: { ja: "ねんりき" },
			damage: 20,
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "ハンドプレス" },
			damage: "50+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "自分の手札の枚数が、相手の手札の枚数より多いなら、30ダメージを追加。" },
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
				cardmarket: 569267,
				tcgplayer: 601416,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [199],
}

export default card
