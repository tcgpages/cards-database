import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ゴーリキー" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "どんなときでも ぜんりょくで こうどう するが つかれたりしない タフで じょうぶな ポケモン。" },
	stage: "Stage1",
	evolveFrom: { ja: "ワンリキー" },

	attacks: [
		{
			name: { ja: "ナックルダウン" },
			damage: 30,
			cost: ["Fighting"],
			effect: { ja: "このワザのダメージは、相手のバトルポケモンにかかっている効果の計算をしない。" },
		},
		{
			name: { ja: "かいりき" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless"],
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
				cardmarket: 668828,
				tcgplayer: 608419,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668828 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668828 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668828 },
		},
	],
	rarity: "Common",
	dexId: [67],
}

export default card
