import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ミカルゲ" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],
	stage: "Basic",
	level: 39,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "かなめのふういん" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、おたがいのプレイヤーは、手札から「トレーナー」を出して使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ダークグレイス" },
			cost: [],
			effect: {
				ja: "自分の山札から、自分のポケモン1匹から進化する「進化カード」を1枚選び、そのポケモンの上にのせ、進化させる。進化させた場合、自分にダメージカウンターを1個のせる。その後、山札を切る。",
			},
		},
		{
			name: { ja: "おにび" },
			damage: 10,
			cost: ["Darkness"],
		},
	],

	weaknesses: [],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 676209 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676209 },
		},
	],
	rarity: "Rare",
	dexId: [442],
}

export default card
