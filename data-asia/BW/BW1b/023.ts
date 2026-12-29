import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ペンドラー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 150,
	types: ["Psychic"],

	description: { ja: "首の ツメを 相手の 体に 食いこませて 毒を 与える。 とても 攻撃的な 性格。" },
	stage: "Stage2",
	evolveFrom: { ja: "ホイーガ" },

	attacks: [
		{
			name: { ja: "ハードローラー" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
		{
			name: { ja: "どくのツメ" },
			damage: 80,
			cost: ["Psychic", "Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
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
				cardmarket: 569956,
				tcgplayer: 600881,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569956,
				tcgplayer: 600881,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [545],
}

export default card
