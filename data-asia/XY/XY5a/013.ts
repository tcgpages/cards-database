import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "キュウコン" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "頭が良くて 執念深い。 ふざけて 尻尾を つかむと １０００年 たたられるという。" },
	stage: "Stage1",
	evolveFrom: { ja: "ロコン" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "けっかいのやしろ" },
			effect: { ja: "このポケモンがいるかぎり、おたがいのプレイヤーは、手札からスタジアムを出せない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ゆれるほのお" },
			damage: 70,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563847,
				tcgplayer: 603687,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563847 },
		},
	],
	rarity: "Uncommon",
	dexId: [38],
}

export default card
