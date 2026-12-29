import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ムシャーナ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "おでこから でる ゆめのけむりは 食べた 夢の 内容によって さまざまな 色に 変わるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ムンナ" },

	attacks: [
		{
			name: { ja: "さきゆめ" },
			cost: ["Psychic"],
			effect: { ja: "自分の山札を3枚引く。このポケモンをねむりにする。" },
		},
		{
			name: { ja: "サイケこうせん" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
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
				cardmarket: 567544,
				tcgplayer: 602752,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567544,
				tcgplayer: 602752,
			},
		},
	],
	rarity: "Common",
	dexId: [518],
}

export default card
