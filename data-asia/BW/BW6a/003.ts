import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ラフレシア" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "花びらの 大きさは 世界一。 ひどい アレルギーを 引き起こす 毒花粉を ばらまいて 歩く。" },
	stage: "Stage2",
	evolveFrom: { ja: "クサイハナ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "アレルギーパニック" },
			effect: { ja: "このポケモンがいるかぎり、おたがいのポケモン全員の弱点は、すべて「×4」としてダメージ計算をする。" },
		},
	],

	attacks: [
		{
			name: { ja: "かふんスプレー" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくとねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 568539 },
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 568539,
				tcgplayer: 601585,
			},
		},
	],
	rarity: "Rare",
	dexId: [45],
}

export default card
