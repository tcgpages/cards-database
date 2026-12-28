import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "マニューラ" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "寒い 地域で 暮らす ポケモン。 ４、５匹の グループは 見事な 連係で 獲物を 追いつめる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニューラ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ひっぺがす" },
			effect: { ja: "自分の場のポケモンについている「ポケモンのどうぐ」を1枚選び、手札にもどす。この特性は、自分の番に何回でも使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 40,
			cost: ["Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562588,
				tcgplayer: 603316,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562588 },
		},
	],
	rarity: "Uncommon",
	dexId: [461],
}

export default card
