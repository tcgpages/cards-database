import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ランクルス" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "ランクルス 同士が 握手すると 脳みそが ネットワークで つながり サイコパワーが 増幅されるのだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ダブラン" },

	attacks: [
		{
			name: { ja: "リンクフュージョン" },
			damage: "10+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "自分のベンチにそれぞれ、「ユニラン」がいるなら30ダメージを追加、「ダブラン」がいるなら60ダメージを追加、「ランクルス」がいるなら90ダメージを追加。" },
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
				cardmarket: 562974,
				tcgplayer: 602916,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562974 },
		},
	],
	rarity: "Uncommon",
	dexId: [579],
}

export default card
