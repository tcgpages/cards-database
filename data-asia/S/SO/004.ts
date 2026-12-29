import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "キュウコン" },
	illustrator: "Tika Matsuno",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: { ja: "頭が良くて 執念深い。 ふざけて しっぽを つかむと １０００年 たたられるという。" },
	stage: "Stage1",
	evolveFrom: { ja: "ロコン" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "きゅうびのうらみち" },
			effect: { ja: "このポケモンがいるかぎり、炎エネルギーがついている自分のポケモン全員のにげるためのエネルギーは、2個ぶん少なくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ほのおのしっぽ" },
			damage: 60,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 681831 },
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [38],
}

export default card
