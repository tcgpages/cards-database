import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "フィオネ" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "暖かい 海を 漂っている。 どんな 遠くに 流されても 生まれた 場所に かならず戻る。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "うみのささやき" },
			effect: { ja: "このポケモンがいるかぎり、自分の水ポケモン全員はこんらんにならず、受けているこんらんは、すべて回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "みずのはどう" },
			damage: 30,
			cost: ["Water", "Water"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598233,
				cardmarket: 469299,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [489],
}

export default card
