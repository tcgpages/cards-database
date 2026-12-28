import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ゴルーグ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "ポケモンや 人を 守るために 古代人に よって 生みだされた。 なぞの エネルギーで 活動する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴビット" },

	attacks: [
		{
			name: { ja: "せいぎのてっけん" },
			damage: 60,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の場に「プラズマ団」のポケモンがいるなら、このワザは失敗。" },
		},
		{
			name: { ja: "シャドーパンチ" },
			damage: 80,
			cost: ["Psychic", "Psychic", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567550,
				tcgplayer: 602733,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 567550,
				tcgplayer: 602733,
			},
		},
	],
	rarity: "Rare",
	dexId: [623],
}

export default card
