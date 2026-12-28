import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "オーベム" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "サイコパワーで 相手の 脳みそを 操り 記憶する 映像を 違う ものに 書き換えてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "リグレー" },

	attacks: [
		{
			name: { ja: "ブレインバレット" },
			cost: ["Psychic"],
			effect: { ja: "相手のポケモン1匹に、そのポケモンについているエネルギーの数×20ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "サイケこうせん" },
			damage: 50,
			cost: ["Psychic", "Psychic"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563348,
				tcgplayer: 603996,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563348 },
		},
	],
	rarity: "Uncommon",
	dexId: [606],
}

export default card
