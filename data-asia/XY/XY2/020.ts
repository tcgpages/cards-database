import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "トドグラー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "鼻の 神経が 敏感。 はじめて 目に する 物は 鼻で 触って 覚えるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "タマザラシ" },

	attacks: [
		{
			name: { ja: "ねむる" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンをねむりにする。このポケモンのHPを「60」回復する。" },
		},
		{
			name: { ja: "アイスボール" },
			damage: 60,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564323,
				tcgplayer: 603398,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564323 },
		},
	],
	rarity: "Common",
	dexId: [364],
}

export default card
