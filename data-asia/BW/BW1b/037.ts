import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ゾロアーク" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "いっぺんに 大勢の 人を 化かす 力を 持つ。 幻の 景色を 見せて 住処を 守る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゾロア" },

	attacks: [
		{
			name: { ja: "わるだくみ" },
			cost: ["Darkness"],
			effect: { ja: "自分の山札から好きなカードを1枚選び、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "イカサマ" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが持っているワザを1つ選び、このワザとして使う。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569971,
				tcgplayer: 600899,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 569971,
				tcgplayer: 600899,
			},
		},
	],
	rarity: "Rare",
	dexId: [571],
}

export default card
