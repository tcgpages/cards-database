import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "パンプジン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "新月の 夜に 不気味な 声で 歌いながら 街中を さまよう。 その歌を 聞くと のろわれる。" },
	stage: "Stage1",
	evolveFrom: { ja: "バケッチャ" },

	attacks: [
		{
			name: { ja: "ぶきみなうたごえ" },
			cost: ["Psychic"],
			effect: { ja: "相手のポケモン全員に、ダメカンをそれぞれ2個ずつのせる。" },
		},
		{
			name: { ja: "ソウルスクリーム" },
			cost: ["Psychic", "Psychic"],
			effect: { ja: "おたがいのバトルポケモンの残りHPが、それぞれ「10」になるように、ダメカンをのせる。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564455,
				tcgplayer: 603168,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564455,
				tcgplayer: 603168,
			},
		},
	],
	rarity: "Rare",
	dexId: [711],
}

export default card
