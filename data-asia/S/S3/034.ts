import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "パッチルドン" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 130,
	types: ["Lightning"],

	description: { ja: "氷漬けの 上半身が 震えると 電気が つくられる。 歩くことが 非常に 苦手。" },
	stage: "Stage1",
	evolveFrom: { ja: "めずらしい化石" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "かじかむうず" },
			effect: { ja: "このポケモンがいるかぎり、相手は手札からエネルギーをポケモンにつけるたび、そのポケモンにダメカンを2個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "エレキボール" },
			damage: 70,
			cost: ["Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568739 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [881],
}

export default card
