import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "マルノーム" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "なんでも まるのみしてしまう。 毛穴から 猛毒の 体液を 分泌して 敵に 浴びせかける。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴクリン" },

	attacks: [
		{
			name: { ja: "どくガス" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
		{
			name: { ja: "まるのみ" },
			damage: "50+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンの残りHPが、このポケモンの残りHPより少ないなら、50ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563995,
				tcgplayer: 603627,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563995 },
		},
	],
	rarity: "Uncommon",
	dexId: [317],
}

export default card
